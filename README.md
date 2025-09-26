# TechCourses Website

A modern, responsive website for sharing technology learning courses. Built with HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Course Filtering**: Filter courses by category (Frontend, Backend, Mobile, Data Science, DevOps)
- **Search Functionality**: Search courses by title, description, or instructor name
- **Course Details Modal**: Click on any course to view detailed information
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Contact Form**: Allow visitors to get in touch
- **Mobile Navigation**: Hamburger menu for mobile devices

## Getting Started

1. **Open the website**: Simply open `index.html` in your web browser
2. **No server required**: This is a static website that runs entirely in the browser

## Customizing Your Courses

To add, edit, or remove courses, modify the `courses` array in `script.js`:

```javascript
const courses = [
  {
    id: 1,
    title: "Your Course Title",
    description: "Course description...",
    category: "frontend", // frontend, backend, mobile, data, devops
    level: "Beginner", // Beginner, Intermediate, Advanced
    duration: "8 weeks",
    price: "$99",
    image: "fas fa-react", // FontAwesome icon class
    instructor: "Your Name",
    students: 500,
    rating: 4.8,
    features: [
      "Feature 1",
      "Feature 2",
      // Add more features...
    ],
    curriculum: [
      "Module 1",
      "Module 2",
      // Add more modules...
    ],
  },
  // Add more courses...
];
```

## Customizing the Design

### Colors

The main brand color is defined in CSS. To change it, update the color values in `styles.css`:

- Primary color: `#6366f1` (purple-blue)
- Text color: `#333`
- Background: `#f8fafc`

### Fonts

The website uses the Inter font from Google Fonts. You can change it by updating the font import in the HTML head and the font-family in CSS.

### Images

Course images use FontAwesome icons. You can replace them with actual images by:

1. Adding image files to an `images/` folder
2. Updating the course data to use image paths instead of icon classes
3. Modifying the course card template in JavaScript

## File Structure

```
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Features Breakdown

### Course Management

- **8 sample courses** across different tech categories
- **Detailed course information** including instructor, duration, price, curriculum
- **Course enrollment system** (currently shows alert, can be connected to payment gateway)

### User Experience

- **Smooth scrolling** navigation
- **Loading animations** for course cards
- **Responsive grid layout** that adapts to screen size
- **Search and filter** functionality with real-time results

### Technical Features

- **Vanilla JavaScript** - no frameworks required
- **CSS Grid and Flexbox** for responsive layouts
- **CSS animations** and transitions
- **Mobile-first design** approach

## Extending the Website

### Adding New Sections

1. Add HTML structure in `index.html`
2. Add corresponding styles in `styles.css`
3. Add any interactive functionality in `script.js`

### Adding a Blog

You could extend this website by adding a blog section for tech articles and tutorials.

### Adding User Accounts

For a full learning platform, you could add user registration, login, and progress tracking.

### Payment Integration

Connect the enrollment buttons to a payment processor like Stripe or PayPal.

## Support

For questions or customization help, you can:

1. Modify the contact information in the HTML
2. Update the contact form to actually send emails (requires backend)
3. Add your social media links in the footer

---

**Note**: This is a static website template. For a fully functional learning platform, you would need to add backend functionality for user management, payment processing, and content delivery.
