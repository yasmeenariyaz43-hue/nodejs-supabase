const express = require("express")
const router = express.Router()
const supabase = require("../supabaseClient")
const validateEnrollment = require("../middleware/validateEnrollment")

// GET /courses
router.get("/courses", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*")

    if (error) throw error

    res.json(data)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})


// POST /enroll
router.post("/enroll", validateEnrollment, async (req, res) => {

  const { student_name, course_id } = req.body

  try {

    const { data, error } = await supabase
      .from("enrollments")
      .insert([{ student_name, course_id }])

    if (error) throw error

    res.status(201).json({
      message: "Student enrolled successfully",
      data
    })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }

})


// GET /courses/:id/enrollments
router.get("/courses/:id/enrollments", async (req, res) => {

  const courseId = req.params.id

  try {

    const { data, error } = await supabase
      .from("enrollments")
      .select("student_name, course_id")
      .eq("course_id", courseId)

    if (error) throw error

    res.json(data)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }

})

module.exports = router