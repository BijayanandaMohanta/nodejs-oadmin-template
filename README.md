# Node.js Admin Panel Template

A modern, responsive admin panel template built with Node.js, Express.js, EJS templating, and Bootstrap. This template provides a solid foundation for building administrative interfaces with features like user authentication, dashboard analytics, user management, and more.

## Features

- **User Authentication**: Simple login/logout system with session management
- **Responsive Dashboard**: Key metrics cards, sales charts, and recent orders table
- **User Management**: View and manage users with role-based access
- **Forms**: Example forms for data input and submission
- **Dark Mode Support**: Toggle between light and dark themes
- **Bootstrap Integration**: Modern UI components with Bootstrap 5
- **EJS Templating**: Server-side rendering with layout support
- **Chart.js Integration**: Interactive charts for data visualization
- **Mobile Responsive**: Optimized for desktop and mobile devices

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: EJS, Bootstrap 5, Chart.js
- **Styling**: Bootstrap Icons, Custom CSS
- **Middleware**: Cookie Parser, Express EJS Layouts

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/BijayanandaMohanta/nodejs-oadmin-template
   cd nodejs-oadmin-template
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

- **Login**: Use username `admin` and password `password` to log in
- **Dashboard**: View key metrics, sales charts, and recent orders
- **Users**: Manage user accounts and roles
- **Forms**: Test form submission functionality
- **Theme Toggle**: Switch between light and dark modes

## Project Structure

```
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── views/                 # EJS templates
│   ├── layout.ejs         # Main layout template
│   ├── dashboard.ejs      # Dashboard page
│   ├── login.ejs          # Login page
│   ├── users.ejs          # Users management page
│   ├── form.ejs           # Example form page
│   ├── header.ejs         # Header component
│   ├── sidebar.ejs        # Sidebar navigation
│   └── footer.ejs         # Footer component
├── public/                # Static assets
│   ├── css/
│   │   └── styles.css     # Custom styles
│   └── js/
│       └── scripts.js     # Custom JavaScript
└── README.md              # Project documentation
```

## Customization

This template is designed to be easily customizable:

- Modify the views in the `views/` directory to change the UI
- Update styles in `public/css/styles.css`
- Add new routes and functionality in `app.js`
- Integrate with your preferred database for persistent data storage
- Add authentication middleware for production use

## Contributing

Feel free to fork this repository and submit pull requests with improvements or additional features.

## License

This project is open source and available under the [ISC License](LICENSE).

---

**Note**: This is a template/demo project. For production use, implement proper security measures, database integration, and user authentication.
