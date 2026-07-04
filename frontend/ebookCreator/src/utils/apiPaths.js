export const API_PATHS = {
  AUTH: {
    REGISTER: "/api/user/register",
    LOGIN: "/api/user/login",
    GET_PROFILE: "/api/user/profile",
    UPDATE_PROFILE: "/api/user/update",
  },
  BOOKS: {
    CREATE_BOOK: "/api/book",
    GET_BOOKS: "/api/book",
    GET_BOOK_BY_ID: "/api/book",
    UPDATE_BOOK: "/api/book",
    DELETE_BOOK: "/api/book",
    UPDATE_COVER: "/api/book/cover",
  },
  AI: {
    GENERATE_OUTLINE: "/api/ai/generate-outline",
    GENERATE_CHAPTER_CONTENT: "/api/ai/generate-chapter-content",
  },
  EXPORT: {
    PDF: "/api/export",
    DOC: "/api/export",
  },
};

export const BASE_URL = "http://localhost:3000";
