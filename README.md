# Dynamic User Card List

This project focuses on understanding core React concepts by building a dynamic user card interface. It demonstrates how components communicate using props, how lists of data can be rendered dynamically, and how smaller components can be composed to form larger user interfaces. The application displays multiple user cards generated from an array of user objects while using Tailwind CSS for modern styling and smooth UI interactions.

## Features

### Dynamic User Rendering
User cards are generated from a JavaScript array stored in React state. The application maps through the user list and dynamically renders a card for each user, showcasing React’s declarative rendering model.

### Reusable React Components
A dedicated `UserCard` component is responsible for displaying each user's information. This separation improves code organization and allows the UI structure to be reused or expanded easily.

### Props for Data Passing
User information such as name, email, and role is passed from the parent `App` component to child components using props, demonstrating React’s unidirectional data flow.

### Nested Component Composition
A `RoleBadge` component is nested inside `UserCard`, showing how smaller UI components can be combined to build more complex interfaces.

### Conditional Rendering
The application highlights users with the **Admin** role by displaying a special badge style, demonstrating conditional rendering based on prop values.

### User Removal Interaction
Each card includes a **Remove User** button that triggers a function in the parent component to remove that user from the state, updating the interface dynamically.

### Tailwind CSS Styling
The interface uses Tailwind CSS utility classes to create visually appealing user cards with shadows, rounded corners, spacing, and hover animations.

### Responsive Layout
Tailwind’s responsive grid system ensures the user cards adapt across screen sizes for a consistent experience on mobile, tablet, and desktop devices.

### Smooth UI Feedback
Hover scaling and transition effects provide subtle interaction feedback, improving the overall user experience.

## Tech Stack

- HTML5  
- React  
- JavaScript (ES6+)  
- Tailwind CSS  
- Vite  

## Purpose

This project reinforces key frontend development concepts:

- Building UIs with React functional components  
- Rendering lists dynamically using `map()`  
- Passing and consuming props in React components  
- Implementing component composition with nested components  
- Managing and updating state with `useState`  
- Handling user events and callbacks between components  
- Styling modern interfaces using Tailwind CSS  
- Structuring React applications for maintainability and scalability  

## How to Use

Download the file and run `npm run dev` in the terminal or Tap on the live link associated with this folder
