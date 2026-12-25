# PFLearn

PFLearn is a free, self-paced learning resource for pilots flying on
**Project Flight / PFATC**. It introduces the basics of communicating
with air traffic control (ATC), following clearances, and completing a
flight from stand to stand.

The site is designed as a straightforward learning centre: browse the
lessons, work through them in order, and use the example radio calls to
build confidence before flying online.

## Course Contents

The course currently contains seven modules:

1.  **Before You Talk:** Flight plans, callsigns, radio numbers, the
    phonetic alphabet, and ATIS.
2.  **Getting Off the Stand:** Clearance, pushback, engine start, and
    taxi.
3.  **Takeoff:** Checking in with Tower, lining up, takeoff clearance,
    and handoff.
4.  **Climb and Enroute:** Checking in with Control, following headings
    and altitude instructions, and changing frequencies.
5.  **Arrival:** Arrival checks, descent, vectors, and approach.
6.  **Landing and Parking:** Tower contact, landing clearance, vacating
    the runway, and taxiing to the stand.
7.  **Your First Full Flight:** A complete example flight that brings
    the earlier lessons together.

> **Important:** PFLearn is an educational resource for use in a flight
> simulator/network environment. It is not real-world pilot training or
> a substitute for official aviation procedures, charts, controller
> instructions, or applicable regulations. Examples in the lessons are
> illustrative. Always follow the current instructions and information
> provided in your session.

## Tech Stack

-   [Next.js](https://nextjs.org/) (App Router)
-   [React](https://react.dev/) and
    [TypeScript](https://www.typescriptlang.org/)
-   [Tailwind CSS](https://tailwindcss.com/)
-   [React Markdown](https://github.com/remarkjs/react-markdown) with
    [remark-gfm](https://github.com/remarkjs/remark-gfm)
-   [gray-matter](https://github.com/jonschlinkert/gray-matter) for
    Markdown frontmatter

Course modules are stored as Markdown files in `content/pilotModules/`. Each
file uses frontmatter for its title, description, category, and display
order. The module loader in `lib/pilotModules.ts` reads those files and the
App Router generates a page for each module.

## Run Locally

### Requirements

-   [Node.js](https://nodejs.org/) (LTS recommended)
-   npm

### Installation

Clone the repository and install its dependencies:

``` bash
git clone https://github.com/Zinheere/PFLearn.git
cd PFLearn
npm install
```

Start the development server:

``` bash
npm run dev
```

Open <http://localhost:3000> in your browser.

## Available Scripts

  Command           Description
  ----------------- ------------------------------------
  `npm run dev`     Start the local development server
  `npm run build`   Create a production build
  `npm run start`   Start the production server
  `npm run lint`    Run ESLint

## Adding or Editing Lessons

1.  Create or edit a `.md` file inside `content/pilotModules/`.

2.  Add frontmatter at the top of the file:

    ``` yaml
    ---
    title: Your module title
    description: A short summary of the lesson
    category: Course category
    order: 8
    ---
    ```

3.  Write the lesson below the frontmatter using Markdown.
    GitHub-flavoured Markdown features, including tables and task lists,
    are supported.

4.  Save the file. The module list and its page are generated from the
    Markdown content.

Use a unique filename for each module. The filename without `.md`
becomes its URL slug. The `order` value controls where it appears in the
course.

## Deployment

PFLearn can be deployed on [Vercel](https://vercel.com/):

1.  Import this GitHub repository into Vercel.
2.  Keep the default Next.js build settings.
3.  Deploy.

Vercel will build the project using the repository's Next.js
configuration. For other hosting providers, use `npm run build` followed
by `npm run start` in an environment that supports Next.js.

## Contributing

Suggestions, corrections, and improvements to the learning material are
welcome. When updating aviation-related examples, keep them clearly
identified as simulator examples and avoid presenting them as real-world
operational guidance.
