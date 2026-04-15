require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const dataDirectory = path.join(__dirname, 'data');
const usersFilePath = path.join(dataDirectory, 'users.json');
const coursesFilePath = path.join(dataDirectory, 'courses.json');

const defaultCourses = [
  {
    id: 1,
    title: 'Advanced Neural Architecture with Python',
    instructor: 'Dr. Helena Vance',
    category: 'DEVELOPMENT',
    price: 10999,
  },
];

app.use(cors());
app.use(express.json());

const readJsonFile = async (filePath, fallbackValue) => {
  try {
    const fileContents = await fs.readFile(filePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return fallbackValue;
    }

    throw error;
  }
};

const writeJsonFile = async (filePath, data) => {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
};

const ensureLocalDataStore = async () => {
  await fs.mkdir(dataDirectory, { recursive: true });

  const existingUsers = await readJsonFile(usersFilePath, null);
  if (existingUsers === null) {
    await writeJsonFile(usersFilePath, []);
  }

  const existingCourses = await readJsonFile(coursesFilePath, null);
  if (existingCourses === null) {
    await writeJsonFile(coursesFilePath, defaultCourses);
  }
};

const getUsers = async () => readJsonFile(usersFilePath, []);
const saveUsers = async (users) => writeJsonFile(usersFilePath, users);
const getCourses = async () => readJsonFile(coursesFilePath, defaultCourses);

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();
    const trimmedName = name?.trim();

    if (!trimmedName || !normalizedEmail || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const users = await getUsers();
    const existingUser = users.find((user) => user.email === normalizedEmail);

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = {
      _id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: trimmedName,
      email: normalizedEmail,
      password,
      role: role || 'student',
    };

    users.push(user);
    await saveUsers(users);

    res.status(201).json({
      message: 'User created successfully',
      user: { id: user._id, name: user.name, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const users = await getUsers();
    const user = users.find((storedUser) => storedUser.email === normalizedEmail && storedUser.password === password);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({
      message: 'Logged in successfully',
      user: { id: user._id, name: user.name, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/courses', async (req, res) => {
  try {
    const courses = await getCourses();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const startServer = async () => {
  try {
    await ensureLocalDataStore();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log('Using local JSON storage from backend/data');
    });
  } catch (error) {
    console.error('Failed to initialize local storage:', error.message);
    process.exit(1);
  }
};

startServer();
