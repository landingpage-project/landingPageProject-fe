# Landing Page Builder - Patient Support Program

A powerful, modern landing page builder built with React 19, TypeScript, and Vite. This application empowers users to create responsive, high-performance landing pages using an intuitive drag-and-drop interface.

## 🚀 Features

### 🎨 Visual Editor

- **Drag & Drop Interface**: Built on [Craft.js](https://craft.js.org/), allowing effortless placement and reordering of components.
- **Real-time Preview**: See changes instantly as you edit.
- **Component Library**: Rich set of ready-to-use components including:
  - Containers (with Flexbox support)
  - Text & Typography
  - Buttons (with advanced hover styling)
  - Images & Videos
  - Titles & Headers
  - Tables
  - Icons & Shapes

### ⚡ Advanced Customization

- **Responsive Design**: Configure unique styles for Desktop, Tablet, and Mobile views.
- **Style Settings**:
  - **Typography**: Font family, size, weight, line height, letter spacing.
  - **Colors & Backgrounds**: Solid colors, gradients, images.
  - **Borders & Radius**: Full control over border styles and corner roundness.
  - **Effects**: Box shadows, opacity, and advanced **CSS Transitions**.
  - **Layout**: Margin, padding, width, height, and flexbox alignment.
- **Interactive States**: Configure specific styles for `Normal`, `Hover`, and `Active` states.
- **Dynamic Variables**: Inject dynamic data (e.g., URL parameters, system values) into text and action fields using the `{{variableName}}` syntax.

### 🛠️ Developer Experience

- **Type-Safe**: Built completely with TypeScript for robust and maintainable code.
- **Fast Build**: Powered by Vite for lightning-fast HMR and building.
- **Modern UI**: Utilizes Ant Design for the editor interface and Tailwind CSS for styling.

## 🛠️ Tech Stack

- **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
- **UI Framework**: [Ant Design](https://ant.design/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [Styled Components](https://styled-components.com/)
- **Drag & Drop**: [Craft.js](https://craft.js.org/), [React Moveable](https://daybrush.com/moveable/)
- **Icons**: [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/)
- **State & Utilities**: [Axios](https://axios-http.com/), [Dayjs](https://day.js.org/)

## 📦 Installation

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd landingPageProject/client
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

## 🚀 Usage

### Development Server

Start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

Build the application for production:

```bash
npm run build
```

### Preview Production Build

Preview the built application locally:

```bash
npm run preview
```


## 📂 Project Structure

```
client/
├── src/
│   ├── assets/       # Static assets (images, fonts, global styles)
│   ├── components/   # React components
│   │   ├── Editor/   # Core editor components (Viewport, Toolbar, etc.)
│   │   ├── Settings/ # Settings panels and controls
│   │   └── Tools/    # Drag-and-drop components (Button, Text, etc.)
│   ├── contexts/     # Global state contexts (Device, Editor state)
│   ├── hooks/        # Custom React hooks
│   ├── pages/        # Application pages/routes
│   ├── utils/        # Helper functions
│   ├── App.tsx       # Main application component
│   └── main.tsx      # Entry point
├── public/           # Public static files
└── .eslintrc.js      # Linting configuration
```

## 📄 License

This project is licensed under the MIT License.
