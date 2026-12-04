export default function handler(req, res) {
  res.status(200).json({
    status: "ok",
    app: "Mektep Qalqan",
    timestamp: new Date().toISOString()
  });
}
