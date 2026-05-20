# Hospital Management System

A combined repository for a hospital management application. This project contains:

- A legacy PHP/MySQL web application in the repository root.
- A modern Laravel API backend under `backend/`.
- A modern React/Vite frontend under `frontend/`.
- Supporting assets, SQL schema, and API endpoints.

## Knowledge Graph

Root repository
  ├─ Legacy PHP app (root files)
  │   ├─ `index.php`, `admin-panel.php`, `doctor-panel.php`, `patientsearch.php`, `contact.php`
  │   ├─ `include/` for common header/footer/config
  │   ├─ `api/` for AJAX and authentication endpoints
  │   └─ `myhmsdb.sql` database schema
  ├─ Modern backend (`backend/`)
  │   ├─ Laravel application structure
  │   ├─ `composer.json`, `artisan`, `routes/`, `app/`, `public/`
  │   └─ API-driven services for authentication and data access
  ├─ Modern frontend (`frontend/`)
  │   ├─ React + Vite application
  │   ├─ `package.json`, `src/`, `public/`
  │   └─ UI built with React, Bootstrap, and Tailwind tooling
  ├─ Assets and styles
  │   ├─ `assets/`, `css/`, `js/`, `images/`
  │   └─ static frontend content for the legacy app
  └─ Documentation
      ├─ `docs/`
      └─ project-level README

## Project Overview

This repository contains two main implementations of a hospital management system:

1. Legacy PHP/MySQL implementation
   - Patient registration and login
   - Doctor and admin login
   - Appointment booking and history
   - Doctor management by admin
   - Contact/feedback form
   - Basic search and record views

2. Modern application stack
   - `backend/`: Laravel-based backend
   - `frontend/`: React/Vite frontend
   - Designed for a cleaner separation between API and UI

## Key Components

- `index.php`: entry point for the legacy PHP application.
- `admin-panel.php`, `doctor-panel.php`: legacy dashboards and admin interfaces.
- `include/`: shared header, footer, configuration, and login checks.
- `api/`: REST-style PHP endpoints for user login, registration, and data operations.
- `myhmsdb.sql`: MySQL schema and seed structure for the legacy application.
- `backend/`: Laravel application with modern PHP API capabilities.
- `frontend/`: React application using Vite, React Router, Bootstrap, and Tailwind tooling.

## What this repository includes

- Legacy PHP frontend and backend code for a hospital management workflow.
- A separate Laravel backend scaffold.
- A separate React/Vite frontend scaffold.
- Static CSS, JS, and image assets.
- SQL schema for MySQL database setup.

## Setup Guide

### Legacy PHP/MySQL app (root)

1. Install XAMPP or another PHP/MySQL environment.
2. Copy the repository contents into your web server document root (for example, `htdocs`).
3. Start Apache and MySQL.
4. Open `phpMyAdmin` and create a database named `myhmsdb`.
5. Import `myhmsdb.sql` into the new database.
6. Open your browser and navigate to `http://localhost/<folder-name>/`.

### Modern backend (`backend/`)

1. Install PHP and Composer.
2. Open a terminal in `backend/`.
3. Run `composer install`.
4. Configure `.env` from `.env.example` if available.
5. Run `php artisan serve` to start the backend server.

### Modern frontend (`frontend/`)

1. Install Node.js and npm.
2. Open a terminal in `frontend/`.
3. Run `npm install`.
4. Run `npm run dev` to start the frontend developer server.

## Dependencies

- PHP
- MySQL
- Apache / XAMPP
- Composer (`backend/`)
- Node.js / npm (`frontend/`)
- Laravel framework (`backend/`)
- React, Vite, Bootstrap, Tailwind (`frontend/`)
- `firebase/php-jwt` for JWT support in the root PHP app

## Recommended Development Flow

- Use the legacy app for the existing PHP/MySQL implementation.
- Use `backend/` and `frontend/` for modern API-driven development.
- Keep database schema changes in `myhmsdb.sql` synchronized with backend migrations if you extend the project.

## Notes

- The root-level README was outdated and described an older version of the project.
- This updated README reflects the current repository structure and multiple application layers.
- The legacy PHP app and the modern backend/frontend live in the same repository but are separate implementations.
