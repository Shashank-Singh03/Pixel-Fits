# Header & Search Button Diagnostics

## Current Issues Identified

### 1. Header Icons (Navbar.tsx)
- **Sparkles icon**: Currently links to `/style-analyzer` (working)
- **Heart icon**: No click handler - needs to navigate to `/favorites`
- **Cart icon**: No click handler - needs to navigate to `/cart`  
- **User icon**: No click handler - needs to navigate to `/profile`

### 2. Search Input (Navbar.tsx)
- **Search input**: No form submission handler
- **Search icon**: Not clickable - needs to trigger search
- **Enter key**: Not handled - needs to submit search

### 3. Hero CTA Buttons (HeroSection.tsx)
- **"Explore Collection" button**: No click handler - needs to navigate to `/evergreen`
- **"Get AI Recommendations" button**: No click handler - needs to open chat or navigate to `/style-analyzer`

### 4. Missing Pages
- `/favorites` - needs to be created
- `/cart` - needs to be created
- `/profile` - needs to be created
- `/search` - needs to be created with search functionality

### 5. Search API
- `/api/products` - needs to support `q` query parameter for search

## Implementation Plan

1. Create missing placeholder pages
2. Wire header icons to proper navigation
3. Implement search functionality
4. Wire hero CTA buttons
5. Add proper form handling for search
6. Create search API endpoint
7. Add tests for all functionality

## Current Test Status
- Tests need to be run to identify any existing failures
- New tests needed for header buttons, hero buttons, and search functionality
