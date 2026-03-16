# Paws & Preferences: Architecture & Logic Documentation

This document explains the core logic, state management, component architecture, and API integration methods used in the **Paws & Preferences** application.

---

## 1. Application Architecture

The application is built using **React** and **Vite**, utilizing a component-based architecture. State flows strictly downwards from the root `App` component to its children.

### Component Tree
```text
App (State Manager & Api Fetcher)
 ├── SwipeDeck (Card Stack UI & Swipe Logic)
 │    └── CatCard (Individual Image & Stamps)
 └── ResultScreen (Summary & Restart)
```

---

## 2. State Management (`App.jsx`)

The entire application relies on a few critical pieces of state managed in the root `App.jsx` component using the `useState` hook:

- `cats`: An array of objects `[{ id: '...', url: '...' }]`. Represents the initial deck of 15 cats.
- `currentIndex`: An integer identifying which card is currently "on top" of the deck.
  - The deck is rendered bottom-up. If `currentIndex` is `14`, it means the 15th card is visually on top. Swiping a card decreases this index.
- `likedCats`: An array storing the subset of cats that the user swiped right on.
- `isFinished`: A boolean that switches the view from the `SwipeDeck` to the `ResultScreen` when true.

---

## 3. Cataas API Integration Logic

The app requires ~15 random cat images. We use the **Cataas (Cat as a Service) API** to achieve this.

### The Fetching Method (`useEffect` in `App.jsx`)
When the app first mounts, a `useEffect` hook triggers the `fetchCats` asynchronous function:

1. **API Call**: We call `https://cataas.com/api/cats?limit=15&skip=0`.
2. **Response**: The API returns an array of JSON objects representing cat records. Crucially, each record has an `id` string (e.g., `"04eEQhDfAL8l5nt3"`).
3. **Data Transformation (Mapping)**: 
   The raw JSON isn't enough because it doesn't contain direct image URLs. We map over the array to construct our own simplified objects:
   ```javascript
   const catList = data
     .filter((c) => c.id) // Ensure the object is valid
     .map((c) => ({ 
       id: c.id, 
       url: `https://cataas.com/cat/${c.id}` // Native endpoint to get the image
     }));
   ```
4. **Initialization**: We update the `cats` state with this array, and set the `currentIndex` to `cats.length - 1` (so the last item in the array is the top of the visual stack).

---

## 4. Swipe Logic & Callbacks

The swiping physics are handled by the `react-tinder-card` library, but the *application logic* of what happens during a swipe is handled by custom callback functions.

### The Flow of a Swipe:
1. **Physical Swipe (`SwipeDeck.jsx`)**: The user physically drags the top `<TinderCard>`.
2. **Direction Extraction**: `react-tinder-card` fires its `onSwipe` event, passing the direction (`'left'` or `'right'`).
3. **Invocation of `handleSwipe`**: `SwipeDeck` calls the `onSwipe` prop passed down from `App.jsx`.
4. **State Update (`App.jsx`)**: 
   ```javascript
   const handleSwipe = useCallback((direction, cat) => {
     if (direction === 'right') {
       // Append the swiped cat to the liked list
       setLikedCats((prev) => [...prev, cat]); 
     }

     setCurrentIndex((prev) => {
       const next = prev - 1; // Move to the previous card in the stack
       if (next < 0) {
         // If there are no cards left, trigger the result screen after a brief delay
         setTimeout(() => setIsFinished(true), 400); 
       }
       return next;
     });
   }, []);
   ```

### Programmatic Swiping (The Buttons):
If the user clicks the ✅ or ❌ buttons instead of swiping:
1. `SwipeDeck` has an array of `useRef` hooks pointing to every `<TinderCard>` component.
2. Clicking a button triggers the asynchronous `swipe()` method on the specific `ref` of the Top Card.
3. This forces the card to animate off-screen, effectively triggering the exact same `onSwipe` callback loop documented above.

---

## 5. Visual Rendering Tricks

### Stack Depth Illusion
In `SwipeDeck.jsx`, we don't just stack cards flatly. We calculate a `depth` based on the difference between the `currentIndex` and the card's native `index`.
```javascript
const depth = currentIndex - index;
const scale = 1 - depth * 0.04;
const translateY = depth * 10;
```
This forces cards further down in the array to shrink (`scale`) and move slightly downwards (`translateY`), creating a realistic 3D deck illusion.

### Like / Nope Stamps (`CatCard.jsx`)
The `isTop` prop and the `swipeDir` state dictate the opacity of the stamps. If the user drags a card right, `swipeDir` becomes `'right'`, and the CSS opacity for the green "LIKE" stamp instantly transitions from `0` to `1`.

---

## 6. Restart Logistics

When the user clicks "Try Again" on the `ResultScreen`:
1. `App.jsx` calls `handleRestart`.
2. `isFinished` gets set to `false`, and `likedCats` is emptied.
3. Instead of fetching 15 new cats from the network (which takes time and bandwidth), the app **shuffles the existing array** of 15 cats using a standard sorting algorithm (`sort(() => Math.random() - 0.5)`). 
4. The user gets a fresh deck experience instantly without a loading screen.
