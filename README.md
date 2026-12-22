# My Brand

My Brand is a personal website and blog project for professionals who want to present their experience, skills, and work online, and share ideas through articles. The site is intended to help visitors learn about its owner, get in touch, and read and discuss blog posts.

## Project goals

- Present the site owner's profile, profession, skills, experience, location, and social links.
- Let visitors send questions or enquiries through a contact form.
- Provide a blog where visitors can read articles and comments and add comments.
- Give the owner an authenticated area to manage articles, enquiries, and profile information.

## Module 1: UI templates

The first module focuses on the user interface, built with HTML, CSS, and JavaScript. It covers the pages and interface elements needed for the planned website; backend behavior and persistent data are outside this module's scope.

Planned views include:

- **Landing page:** an introduction to the owner, featured work or articles, and navigation.
- **About/profile page:** profile picture, profession, skills, experience, physical address or location, and social media links.
- **Blog pages:** an article list, article detail, and visible comments with a comment form.
- **Contact page:** a form for visitor questions and enquiries.
- **Sign-in page:** the entry point for the blog owner.
- **Owner dashboard:** article list and controls to create, edit, or delete articles; a list of visitor enquiries; and profile editing.
- **Optional account/profile settings:** subscription or reminder preferences and account activity information.

## Optional future features

- Email confirmation when a visitor subscribes.
- Email notifications for subscribers when a new article is published.
- Sign-in with a social account, such as Google or Facebook.

## Technology

- HTML
- CSS
- JavaScript

## Project structure

The UI templates for this module are intended to live in the `UI/` directory.

```text
.
└── UI/     # Website pages, styles, scripts, and related UI assets
```

## Getting started

No build tools or dependencies are required for the planned static UI. Once the pages are in `UI/`, open the relevant HTML file in a browser. For a local web server, you can use any static file server and serve the `UI/` directory.

## GitHub Pages

The UI templates are intended to be published as a GitHub Pages project site. Configure the repository's Pages settings to use the branch and folder that contain the UI entry page (for example, a `gh-pages` branch with the files at its root). Add the published URL here after deployment.

## Development workflow

1. Create a feature branch for the UI work.
2. Build the pages and shared UI elements in `UI/` using HTML, CSS, and JavaScript.
3. Review the pages in a browser at desktop and mobile sizes.
4. Open a pull request for review and feedback.
5. Publish the completed UI through GitHub Pages.

## Project planning

Track the work on a Trello board. Suggested stories include the landing page, contact page, about/profile page, sign-in page, article list and detail, owner dashboard, article creation and editing, enquiries view, and profile editing. Add bugs and supporting tasks as they are identified.

## Status

This repository is being prepared for the My Brand UI module. Update this section with the current implementation and live demo link as the project progresses.
