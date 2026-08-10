import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Repository, RepositoryState } from "@/types";

const initialState: RepositoryState = {
  items: {},
  recentIds: [],
  pinnedIds: [],
  favoriteIds: [],
  activeRepositoryId: null,
  searchQuery: "",
  searchResults: [],
  isSearching: false,
};

function recomputeCollections(state: RepositoryState) {
  const all = Object.values(state.items);
  state.pinnedIds = all.filter((r) => r.isPinned).map((r) => r.id);
  state.favoriteIds = all.filter((r) => r.isFavorite).map((r) => r.id);
}

const repositorySlice = createSlice({
  name: "repository",
  initialState,
  reducers: {
    repositoriesReceived(state, action: PayloadAction<Repository[]>) {
      for (const repo of action.payload) {
        state.items[repo.id] = repo;
      }
      recomputeCollections(state);
    },
    repositoryReceived(state, action: PayloadAction<Repository>) {
      state.items[action.payload.id] = action.payload;
      recomputeCollections(state);
    },
    repositoryOpened(state, action: PayloadAction<string>) {
      state.activeRepositoryId = action.payload;
      state.recentIds = [
        action.payload,
        ...state.recentIds.filter((id) => id !== action.payload),
      ].slice(0, 12);
    },
    repositoryFavoriteToggled(state, action: PayloadAction<Repository>) {
      state.items[action.payload.id] = action.payload;
      recomputeCollections(state);
    },
    repositoryPinToggled(state, action: PayloadAction<Repository>) {
      state.items[action.payload.id] = action.payload;
      recomputeCollections(state);
    },
    searchQueryChanged(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    searchStarted(state) {
      state.isSearching = true;
    },
    searchCompleted(state, action: PayloadAction<Repository[]>) {
      state.isSearching = false;
      state.searchResults = action.payload;
    },
    activeRepositoryCleared(state) {
      state.activeRepositoryId = null;
    },
  },
});

export const {
  repositoriesReceived,
  repositoryReceived,
  repositoryOpened,
  repositoryFavoriteToggled,
  repositoryPinToggled,
  searchQueryChanged,
  searchStarted,
  searchCompleted,
  activeRepositoryCleared,
} = repositorySlice.actions;

export default repositorySlice.reducer;
