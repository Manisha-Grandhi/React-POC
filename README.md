# React learning tasks

A small task tracker for practicing React with TypeScript. Add or edit a task,
mark it complete, or delete it. Tasks are kept in React state and are lost when
you refresh the page.

## Run the app

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. You can also run `npm run build` to check
the TypeScript code and build the app, or `npm run lint` to check the code.

## Where to find the concepts

- **Components:** `App` displays the page; `TaskItem` displays one task.
- **Props:** `App` passes a task and event handlers to each `TaskItem`.
- **State and hooks:** `useState` keeps the form text, validation message,
  and task list up to date. `useRef` creates IDs without causing renders.
- **Events and forms:** `onSubmit` handles the form, while `onChange` and
  `onClick` respond to input and button actions.
- **Validation:** the add and edit forms trim whitespace and require at least
  three characters; the inputs limit titles to 80 characters.
- **Conditional rendering:** the page displays either tasks or an empty message,
  and shows validation feedback when needed.
- **Effects:** `useEffect` updates the browser tab title when the number of
  remaining tasks changes.
- **Custom hooks:** `useTasks` in `src/useTasks.ts` groups task state and
  operations so the component can use them.

Try adding a task, submitting an empty form, editing a task, and checking it
off. Then follow each action from the event handler to the state update and see
how React renders the result.
