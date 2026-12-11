# ALCHEConnect
ALCHEConnect is a student-focused web portal that helps ALCHE students discover campus activities, explore events, and save activities they’re interested in. Built with HTML, CSS, and JavaScript.

![Screenahoot Image](https://github.com/mugisha-eric/ALCHEConnect/blob/main/assets/demo/home.png)


Our website is responsive when tested on different devices, the screen remained nice and well readable under different device formats.
We distributed our works into features and each member worked on assigned features, this method ease the work and prevented conflicts on functionality of different keys of our website.


# Key features
1. Activity cards from data: every activity is stored once in ```data.js``` and rendered as a card by JavaScript, so Home, Explore and My Activities always show consistent information.
2. Smart regex search with live results: results update as the student types. It matches the start of words, accepts words in any order, supports "quoted phrases", searches several fields, and highlights the matches.
3. Category filtering and sorting: narrow the list by category and sort it, working together with the search.
Details page: one reusable page shows the description, schedule, location and useful information for any activity, chosen by the ```?id=``` in the address.
4. Register Interest form: validated name, institutional-style email and student ID, with accessible error messages and a local confirmation (no data leaves the browser).
5. My Activities shortlist: add and remove activities, see a live count in the navigation, and keep the shortlist after a page refresh using localStorage.
6. About and Contact: team information, credited sources, and a validated contact form.
7. Responsive and accessible: works on phones, tablets and desktops, and can be used with a keyboard and screen reader.

# Pages and user flow
```index.html``` Explains the purpose of the site, shows featured activities, and points to Explore

```explore.html```  Browse every activity with search, category filter and sorting

```details.html``` Everything about one activity, with shortlist and register actions

```register-interests.html``` Validated interest form with a confirmation message

```my-activities.html``` The student's shortlist, with remove buttons and a count

```about.html``` Team and purpose of the project

```contact.html``` Validated contact form and contact information

# Project structure
ALCHEConnect
```
├── index.html              
├── about.html               
├── contact.html               
├── explore.html              
├── details.html              
├── activities.html            
│
└── assets/
    │
    ├── css/
    │   ├── main.css
    │   ├── layout.css
    │   ├── component.css
    │   ├── contact.css
    │   ├── detail.css
    │   ├── explore.css
    │   ├── my-activities.css
    │   └── register.css
    ├── js/
    │   ├── script.js
    │   ├── data.js
    │   ├── search.js
    │   ├── featured.js
    │   ├── explore.js
    │   ├── details.js
    │   ├── contact.js
    │   ├── my-activities.js
    │   ├── register.js
    │   └── shortlist.js
    │
    └── img
```

Live site: https://mugisha-eric.github.io/ALCHEConnect/

# Video explaining our website
Watch here: https://youtu.be/3sXNrVc4XCQ
