# CIS124 Portfolio Website

**Author:** Cohen Rollins  
**Course:** CIS124 Web Development, Fall 2026  
**Phase 1 and 2 due:** December 12, 2026  
**Final version due:** December 19, 2026

## About the site

I made this portfolio for my web development course. It has a bit about me, my IT experience, projects I've worked on, and a contact form for the final project. I also plan to keep updating it after the class.

## Pages

- `index.html` - home page and introduction
- `resume.html` - school, work experience, and skills
- `projects.html` - home lab, PERC Bot, networking, and other IT projects
- `future.html` - ideas for Beautalgoose monitoring and game server projects
- `contact.html` - course contact form with validation

The pages all use `styles.css`. The contact form uses `script.js`.

## How to view it

This is the school section of my Merope-C website. The site is set up for [merope-c.com/school/](https://merope-c.com/school/) on my home server. The main Merope-C navigation links to it directly, but the class pages are kept together in this folder.

You can also open `index.html` locally in a browser from the `school` folder. All four pages use the same `styles.css` file.

## Form testing

The contact form is a class demonstration. It checks the name length, approved email domains, phone format, required fields, and matching passwords. A successful submission goes to the ZyBooks form viewer using POST, as required by the assignment.

**Use fake information and test passwords only.** The form does not store submitted passwords or other field values. This is not an account registration page.

## Tools

HTML, CSS, JavaScript, GitHub, and my Linux web server.

## Testing

Before submitting, check all five pages with the [W3C HTML validator](https://validator.w3.org/) and test the form with good and bad example inputs. The exact final commit URL is submitted through Canvas for each phase.

## Updates

- December 5, 2026 - Set up the four portfolio pages, shared stylesheet, and required contact form.
- December 5, 2026 - Connected the portfolio to Merope-C's navigation and matched its dark design.
- December 5, 2026 - Fixed the header layout, simplified the colors, and put LinkedIn in the School / Portfolio menu.
- December 5, 2026 - Added a Future Plans page for my home lab and ideas for game servers.
- December 5, 2026 - Cleaned up the writing on the school pages so it sounds more like me.
