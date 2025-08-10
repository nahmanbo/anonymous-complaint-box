// controllers/complaintsController.js
import { supabase } from "../db/supabaseClient.js";

// Handle complaint submission form
export const submitComplaint = async (req, res) => {
  const { category, message } = req.body;

  const { error } = await supabase
    .from("complaints")
    .insert([{ category, message }]);

  if (error) {
    console.error("Failed to save complaint:", error.message);
    return res.status(500).send("Error saving complaint");
  }

  res.redirect("/thankyou.html");
};

// Handle admin login via password
export const handleAdminLogin = async (req, res) => {
  const { password } = req.body;

  if (password === process.env.ADMIN_PASSWORD) {
    return res.redirect("/admin");
  }

  return res.status(403).send("Access denied: incorrect password");
};

// View all complaints (admin page)
export const viewComplaints = async (req, res) => {
  const { data, error } = await supabase
    .from("complaints")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("❌Failed to fetch complaints:", error.message);
    return res.status(500).send("Error loading complaints");
  }

  let html = `<h1>All Complaints</h1>`;
  data.forEach((c) => {
    html += `
      <div style="border:1px solid #ccc; padding:10px; margin:10px">
        <strong>Category:</strong> ${c.category}<br/>
        <strong>Message:</strong> ${c.message}<br/>
        <small>Submitted at: ${new Date(c.created_at).toLocaleString()}</small>
      </div>`;
  });

  res.send(html);
};
