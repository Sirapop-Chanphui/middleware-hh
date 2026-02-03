function assignmentValidation(req, res, next) {
    const { title, content, category, email } = req.body;
  
    // required fields
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
  
    if (!content) {
      return res.status(400).json({ message: "Content is required" });
    }
  
    if (!category) {
      return res.status(400).json({ message: "Category is required" });
    }
  
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
  
    // content length: 500 - 1000
    if (content.length < 500 || content.length > 1000) {
      return res.status(400).json({
        message: "Content length must be between 500 and 1000 characters",
      });
    }
  
    // category validation
    const allowedCategories = ["Math", "English", "Biology"];
    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        message: "Category must be Math, English, or Biology",
      });
    }
  
    // email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Email format is invalid",
      });
    }
  
    // ผ่านทุก validation
    next();
  }
  
  export default assignmentValidation;
  