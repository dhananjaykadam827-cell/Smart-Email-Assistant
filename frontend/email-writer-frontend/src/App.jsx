
import { useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  TextField,
  Button,
  MenuItem,
  Paper,
  Box,
} from "@mui/material";

function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("professional");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const generateReply = async () => {
    if (!emailContent.trim()) return;

    try {
      setLoading(true);
      setReply("");

      const response = await axios.post(
        "http://localhost:8080/api/email/generate",
        { emailContent, tone }
      );

      setReply(response.data);
    } catch (error) {
      alert("Failed to generate reply. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Email Reply Generator
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Generate professional email replies using AI.
      </Typography>

      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography fontWeight="bold" mb={1}>
          Original Email
        </Typography>

        <TextField
          fullWidth
          multiline
          rows={6}
          placeholder="Paste your email here..."
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
        />

        <Typography fontWeight="bold" mt={3} mb={1}>
          Select Tone
        </Typography>

        <TextField
          select
          fullWidth
          value={tone}
          onChange={(e) => setTone(e.target.value)}
        >
          <MenuItem value="professional">Professional</MenuItem>
          <MenuItem value="friendly">Friendly</MenuItem>
          <MenuItem value="formal">Formal</MenuItem>
          <MenuItem value="casual">Casual</MenuItem>
          <MenuItem value="polite">Polite</MenuItem>
        </TextField>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 3, py: 1.5 }}
          onClick={generateReply}
          disabled={loading || !emailContent.trim()}
        >
          {loading ? "Generating..." : "Generate Reply"}
        </Button>
      </Paper>

      {reply && (
        <Paper elevation={2} sx={{ p: 3, mt: 3 }}>
          <Box display="flex" justifyContent="space-between" mb={2}>
            <Typography variant="h6" fontWeight="bold">
              Generated Reply
            </Typography>

            <Button
              onClick={() => navigator.clipboard.writeText(reply)}
            >
              Copy
            </Button>
          </Box>

          <Typography sx={{ whiteSpace: "pre-wrap" }}>
            {reply}
          </Typography>
        </Paper>
      )}
    </Container>
  );
}

export default App;
