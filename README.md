# Job Application Autofill Chrome Extension

## Overview
This project is a simple Chrome Extension (Manifest V3) that helps users autofill common job application form fields such as full name, email address, phone number, and skills/experience with a single click.

The extension is designed to save time by automatically detecting standard input fields and text areas on job application pages and filling them with predefined values.

## Features
- Autofill full name, email address, phone number, and skills/experience
- Simple popup UI with an "Autofill Form" button
- Uses content scripts for DOM selection and manipulation
- Built using plain JavaScript (ES6+) without any external frameworks

## Tech Stack
- JavaScript (ES6+)
- Chrome Extension (Manifest V3)
- HTML

## Setup and Installation
1. Open Google Chrome
2. Navigate to chrome://extensions
3. Enable *Developer mode* (top-right corner)
4. Click *Load unpacked*
5. Select the project folder (job-autofill-extension)
6. The extension will be added to Chrome

## How to Use
1. Open any job application form in Google Chrome
2. Click the Chrome Extensions icon
3. Select *Job Application Autofill*
4. Click the *Autofill Form* button
5. The form fields will be automatically filled

## Notes
- This extension assumes standard input field names for job application forms.
- The autofill values can be easily customized in the content.js file
