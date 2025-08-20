const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const SECRET = 'changeme';

let users = [{ username: 'admin', password: bcrypt.hashSync('admin', 8), balance: 1000 }];
let settings = { rtp: 95, bonus: 0 };

function auth(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.sendStatus(401);
    req.user = decoded;
    next();
  });
}

app.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) return res.status(400).send('User exists');
  users.push({ username, password: bcrypt.hashSync(password, 8), balance: 100 });
  res.send('Registered');
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(400).send('No user');
  if (!bcrypt.compareSync(password, user.password)) return res.status(400).send('Bad password');
  const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
  res.json({ token, balance: user.balance });
});

app.post('/spin', auth, (req, res) => {
  const { bet } = req.body;
  const user = users.find(u => u.username === req.user.username);
  if (user.balance < bet) return res.status(400).send('Not enough balance');
  user.balance -= bet;

  const winChance = settings.rtp / 100;
  const win = Math.random() < winChance;
  let payout = 0;
  if (win) payout = bet * (2 + Math.random() * 8);
  user.balance += payout;

  res.json({ result: win ? 'WIN' : 'LOSE', payout, balance: user.balance });
});

app.get('/settings', auth, (req, res) => {
  if (req.user.username !== 'admin') return res.sendStatus(403);
  res.json(settings);
});

app.post('/settings', auth, (req, res) => {
  if (req.user.username !== 'admin') return res.sendStatus(403);
  settings = req.body;
  res.json(settings);
});

app.listen(4000, () => console.log('Server running on 4000'));
