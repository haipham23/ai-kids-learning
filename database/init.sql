-- AI Kids Learning Platform Database Schema

CREATE DATABASE IF NOT EXISTS ai_kids_learning;
USE ai_kids_learning;

-- Users table for children accounts
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    age INT NOT NULL CHECK (age >= 5 AND age <= 12),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Topics table (AI to make game, AI to make web)
CREATE TABLE topics (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    color VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Lessons table
CREATE TABLE lessons (
    id INT PRIMARY KEY AUTO_INCREMENT,
    topic_id INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    content TEXT NOT NULL,
    order_index INT NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE
);

-- User progress tracking
CREATE TABLE user_progress (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    lesson_id INT NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_lesson (user_id, lesson_id)
);

-- Insert initial topics
INSERT INTO topics (title, description, icon, color) VALUES
('Use AI to Make Games', 'Learn how to create fun games using artificial intelligence!', '🎮', '#FF6B6B'),
('Use AI to Make Websites', 'Discover how to build amazing websites with AI help!', '🌐', '#4ECDC4');

-- Insert lessons for "Use AI to Make Games" topic
INSERT INTO lessons (topic_id, title, description, content, order_index) VALUES
(1, 'Hello World Game', 'Create your first simple game!', 'Welcome to your first game! Today we will learn how to make a simple "Hello World" game where a character says hello to the player.', 1),
(1, 'Moving Character', 'Learn to make characters move around!', 'Now let\'s make our character move! We will use arrow keys to control our character and make it walk around the screen.', 2),
(1, 'Collecting Items', 'Add items for your character to collect!', 'Time to add some fun! Let\'s create items that our character can collect and keep score of how many items we gather.', 3),
(1, 'Simple Counter', 'Keep track of points and score!', 'Let\'s add a counter to keep track of our score! Every time we collect an item, our score will go up by one.', 4);

-- Insert lessons for "Use AI to Make Websites" topic
INSERT INTO lessons (topic_id, title, description, content, order_index) VALUES
(2, 'Hello World Website', 'Create your first webpage!', 'Welcome to web development! Today we will create a simple webpage that says "Hello World" and learn about HTML.', 1),
(2, 'Adding Colors and Styles', 'Make your website colorful and pretty!', 'Let\'s make our website beautiful! We will learn about CSS to add colors, fonts, and make our page look amazing.', 2),
(2, 'Interactive Buttons', 'Add buttons that do fun things!', 'Time to make our website interactive! We will add buttons that change colors and do cool things when you click them.', 3),
(2, 'Simple Counter Website', 'Create a website with a working counter!', 'Let\'s build a website with a counter that goes up when you click a button! This will be your first interactive website.', 4);
