# Nagham | نغمة

## Video Demo
(https://youtu.be/i8WG5zhUYU8)

## Description

Nagham (نغمة) is a simple and responsive music library website that allows users to organize and manage their favorite songs in one place.

I created this project as my CS50x Final Project to practice and demonstrate my knowledge of HTML, CSS, and JavaScript. The main idea behind Nagham is to provide users with an easy way to keep track of songs they enjoy, organize them by mood, and quickly find specific songs.

The website uses a dark-themed design with purple accents and a musical background to create an atmosphere that matches its purpose. It is also responsive, so users can access it from both desktop computers and mobile devices.

## Features

Nagham includes several features that make managing a personal music library easier:

### 1. Add Songs
Users can add new songs through an input dialog. Each song can include:
- Song title.
- Artist name.
- Release year.
- Personal rating.
- Music mood or category.
- Album cover image URL.
- Favorite status.

### 2. Edit Songs
Users can edit an existing song whenever they want to update its information. The dialog title changes depending on whether the user is adding a new song or editing an existing one.

### 3. Delete Songs
Users can remove songs from their library using the delete button on each song card.

### 4. Favorites
Users can mark songs as favorites using the favorite button. The My Favorites section displays only the songs marked as favorites.

### 5. Search
The search feature allows users to find songs by entering either the song title or the artist's name.

### 6. Mood Filtering
Users can filter their music library according to different moods:
- All
- Rock
- Chill
- Rap
- Classic

### 7. Local Storage
Nagham uses the browser's localStorage to save the user's songs. This means that songs remain saved after refreshing or closing the browser on the same device and browser.

The application also includes sample songs when it is initialized for the first time. After that, changes made by the user are saved locally.

## Files and Their Functions

The project contains three main code files and an images folder:

### index.html
This file contains the structure of the website. It includes the header, navigation buttons, search field, mood filters, songs container, and the dialog used to add or edit songs.

### style.css
This file controls the visual appearance of the website. It defines the dark theme, purple accents, song cards, buttons, dialog styling, and responsive layouts.

It also includes the musical background image and styling adjustments that help the website display correctly on different screen sizes.

### script.js
This file contains the main functionality of the application. It handles:
- Adding new songs.
- Editing and deleting songs.
- Managing favorite songs.
- Searching by title or artist.
- Filtering songs by mood.
- Displaying songs dynamically.
- Saving and retrieving data using localStorage.

### images/
This folder contains the background image used in the website.

Album cover images are added through image URLs provided when creating or editing a song.

## Design Decisions

I chose a dark theme because it fits the music-library concept and makes the website comfortable to use. Purple was selected as the main accent color to give the interface a consistent visual identity.

I also added a musical background image to make the website more visually connected to its purpose. Transparent backgrounds and subtle visual effects help keep the content readable.

Another important decision was using a dialog for adding and editing songs instead of navigating to separate pages. This keeps the experience simple and allows users to manage their songs without leaving the main page.

I also focused on responsive design so that the website would remain usable on smaller screens. I tested the main features on both my computer and a real mobile device.

## Technologies Used

- **HTML5:** Used to build the structure of the website.
- **CSS3:** Used for styling, layout, background effects, and responsive design.
- **JavaScript:** Used to implement the interactive features.
- **localStorage:** Used to save the music library in the browser.
- **JSON:** Used to convert song data into a format that can be stored and retrieved from localStorage.

## AI Assistance

I used ChatGPT as a learning and development assistant during this project. It helped me understand JavaScript concepts, work through errors, improve parts of the code, and make design adjustments.

I also used AI assistance to review and improve some parts of the project. I tested the functionality and made adjustments throughout the development process.

## Conclusion

Nagham was an opportunity to apply what I learned in CS50x to a practical project. Through building this website, I practiced working with HTML, CSS, and JavaScript, handling user input, updating page content dynamically, and storing information in the browser.

The project also helped me understand how different parts of a website work together to create an interactive user experience.

I hope to continue improving my web development skills and building more projects in the future.
