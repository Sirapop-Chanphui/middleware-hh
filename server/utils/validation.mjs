// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Valid categories
const validCategories = ["Math", "English", "Biology"];


export function validateAssignment(data) {
  const errors = {};

  // Validate Content
    const contentLength = data.content.length;
    if (contentLength < 500) {
      errors.content = "Content must be at least 500 characters";
    } else if (contentLength > 1000) {
      errors.content = "Content must not exceed 1000 characters";
    }

  // Validate Category
  if (!data.category || typeof data.category !== "string") {
    errors.category = "Category is required";
  } else if (!validCategories.includes(data.category)) {
    errors.category = `Category must be one of: ${validCategories.join(", ")}`;
  }

  // Validate Email
  if (!data.email || typeof data.email !== "string") {
    errors.email = "Email is required";
  } else if (!emailRegex.test(data.email)) {
    errors.email = "Email format is invalid";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
