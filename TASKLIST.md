# Task List

This file shows the current progress of all tasks in this project.
It is automatically updated by dev0 as tasks are completed.

---

## Phase 1

- [ ] ⏳ **Setup Types and Local Storage Manager**
  Define TypeScript interfaces for `Video`, `Note`, and `Tag`. Implement a storage utility service that handles reading/writing to LocalStorage with error handling. Create a custom hook or Zustand store to expose this data to the app.

Acceptance Criteria:
- Interfaces defined for Video (id, youtubeId, title, thumbnail, duration, tags[], notes[]) and Note (id, timestamp, text).
- Store initializes from LocalStorage on load.
- Methods exist to add, update, and delete videos.

- [x] ✅ **Implement App Layout and Routing**
  Create the main application shell using shadcn/ui components. Setup React Router with routes for Home (Dashboard) and Video Detail view. Create a responsive Sidebar/Navbar.

Acceptance Criteria:
- Sidebar navigation (Home, Settings/Data).
- Main content area renders child routes.
- Responsive design (mobile-friendly navigation).

## Phase 2

- [ ] ⏳ **Create 'Add Video' Modal and URL Parser**
  Develop a modal dialog to add a new video. Implement a utility function to extract the YouTube Video ID from various URL formats (youtu.be, youtube.com/watch, etc.). Fetch basic metadata (thumbnail URL) if possible, or generate default.

Acceptance Criteria:
- Input field for YouTube URL.
- Regex validation for YouTube URLs.
- On submit, a new Video object is created and saved to the store.
- User is redirected to the new video or list updates.

- [ ] ⏳ **Build Video Dashboard (Grid View)**
  Create the main landing page displaying saved videos in a grid. Use shadcn/ui Cards to show thumbnail, title, and tag badges.

Acceptance Criteria:
- Grid layout responsive to screen size.
- Cards display video thumbnail (standard YouTube thumbnail URL structure) and title.
- Clicking a card navigates to the Video Detail view.
- Empty state message if no videos exist.

- [ ] ⏳ **Implement Video Player Page**
  Create the detail view for a single video. Integrate `react-youtube` (or iframe) to play the video based on the ID in the URL params. Layout should split between the player and the notes/sidebar.

Acceptance Criteria:
- Video player loads correctly.
- Player state (current time) is accessible to the parent component.
- Layout handles resizing (player takes focus).

- [ ] ⏳ **Develop Timestamped Notes System**
  Build the functionality to add notes while watching. Include a button to 'Capture Timestamp' which grabs the player's current time. Display notes in a list below/beside the player.

Acceptance Criteria:
- 'Add Note' input allows text entry.
- Clicking 'Add' saves the note with the current player timestamp.
- Clicking a saved note's timestamp seeks the player to that second.
- Notes persist to LocalStorage via the store.

## Phase 3

- [ ] ⏳ **Implement Tagging System**
  Allow users to add tags to videos for organization. Create a tag input component that allows creating new tags or selecting existing ones.

Acceptance Criteria:
- UI to add/remove tags on the Video Detail page.
- Tags are stored in the Video object.
- Visual badge display for tags.

- [ ] ⏳ **Add Search and Filtering**
  Implement a search bar on the Dashboard to filter videos by title, tags, or note content.

Acceptance Criteria:
- Search input filters the grid view in real-time.
- Filter dropdown to select specific tags.
- Clear visual feedback when results are filtered.

- [ ] ⏳ **Data Management (Import/Export)**
  Since there is no backend, provide a way to backup data. Create a Settings page to export all data as JSON and import a JSON file to restore.

Acceptance Criteria:
- 'Export Data' button downloads a .json file.
- 'Import Data' file picker validates and loads data into LocalStorage.
- Confirmation dialog before overwriting current data on import.

## Phase 4

- [ ] ⏳ **UI Polish and Error Handling**
  Refine the UI with proper spacing, loading states, and error boundaries. Handle cases where YouTube videos might be deleted or private.

Acceptance Criteria:
- Consistent styling using Tailwind/shadcn.
- Graceful handling of invalid video IDs.
- Empty states for notes/tags are visually pleasing.

---

_Last updated by dev0 automation_
