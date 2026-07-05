# Modular Product & Category Manager

Modular Product & Category Manager App is a lightweight, fully client-side inventory and catalog management application. Built entirely with vanilla technologies, it provides standalone session orchestration and standard CRUD (Create, Read, Update, Delete) capabilities to organize specific items and their associated category relationships.

## 🚀 Features

- **Relational CRUD Matrix:** Interactive panels in `crud.html` enabling synchronized addition, update, or destructive deletion workflows for both standalone categories and multiple mapped items.
- **Cascading Constraints:** Integrated data mapping logic in `crud-script.js` that triggers relational cascade operations—deleting a master category automatically purges all child items to ensure state integrity.
- **Dynamic Structural Templates:** Uses asynchronous Fetch API streams in `header.js` to parse, capture, and append `header.html` into generic navigation nodes across decentralized pages.
- **Session Protection Middleware:** Standard guard blocks inside `security.js` intercept unauthorized routing, validating local user objects inside `sessionStorage` and redirecting unauthenticated traffic instantly to `login.html`.
- **LocalStorage Data Layers:** Implements immediate local storage caching via `localStorage` parsing pipelines to preserve inventory states safely across continuous browser reloads.

## 🧰 Tech Stack

- **HTML5:** Modular web page layouts (`about.html`, `crud.html`, `home.html`, `index_9.html`, `login.html`).
- **CSS3:** Adaptive Grid models, Flexbox navigation blocks, responsive view breakpoints, and unified form aesthetics (`crud_style.css`, `style.css`).
- **JavaScript (ES6+):** Multi-array mutation utilities, asynchronous network streams, session validators, and dynamic state-rendering handlers.

## 📂 Project Structure

```text
├── login.html        # Secure entry form and authentication setup
├── index_9.html      # Welcome portal and personalized greeting section
├── home.html         # Application dashboard interface
├── crud.html         # Workspace card holding the category and product grids
├── about.html        # Overview page describing the technical stack
├── header.html       # Shared standalone navigation bar structure
├── style.css         # Typography, global reset rules, and layout systems
├── crud_style.css    # Layout grids for cards, forms, and item feeds
├── header.js         # Navigation layout injector script
├── security.js       # Authentication gate and redirection rules
├── script.js         # UI mouse micro-interactions and button effects
└── crud-script.js    # Data state logic, storage adapters, and CRUD pipelines
```  
└── crud-script.js    # Data state logic, storage adapters, and CRUD pipelines
## 🔧 Getting Started  
To operate this inventory workspace locally:  

1. Clone the repository:  

`git clone [https://github.com/telesphore8527/modular-crud-inventory.git]`  
2. Launch the environment:  
Open `login.html` inside your browser to clear any active sessions, register a new username, and access the application dashboard safely.  

## 📄 License  
This project is open-source and available under the MIT License.  

**Created by Telesphore**