const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/records', require('./routes/records'));
app.use('/api/dashboard', require('./routes/dashboard'));

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/finance', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('MongoDB connected');
    // Seed roles
    const Role = require('./models/Role');
    const roles = [
      { name: 'Viewer', permissions: ['read'] },
      { name: 'Analyst', permissions: ['read', 'write'] },
      { name: 'Admin', permissions: ['read', 'write', 'delete', 'manage_users'] }
    ];
    for (const role of roles) {
      const existing = await Role.findOne({ name: role.name });
      if (!existing) {
        await new Role(role).save();
      }
    }
  })
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));