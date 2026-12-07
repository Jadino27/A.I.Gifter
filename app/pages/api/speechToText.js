// Import necessary libraries
import OpenAI from "openai";
import { exec, execSync } from 'child_process';
import fs from 'fs';

const random = Math.floor(Math.random() * 1000000); //random number for the input/output files name

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
// This function handles POST requests to the /api/speechToText route

export default async function POST(request, res) {
  // Check if the OpenAI API key is configured
  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: "OpenAI API key not configured, please follow instructions in README.md" });
  }

  // Parse the request body
  const req = await request;

  // Extract the audio data from the request body
  const base64Audio = req.body.audio;

  // Convert the Base64 audio data back to a Buffer
  const audio = Buffer.from(base64Audio, 'base64');

  try {
    // Convert the audio data to text
    const text = await convertAudioToText(audio);
    // Return the transcribed text in the response
    return res.status(200).json({result: text});

  } catch(error) {

    // Handle any errors that occur during the request
    if (error.response) {
      console.error(error.response.status, error.response.data);
      return res.status(500).json({ error: error.response.data });

    } else {
      console.error(`Error with OpenAI API request: ${error.message}`);
      return res.status(500).json({ error: "An error occurred during your request." });
    }
  }

}

// This function converts audio data to text using the OpenAI API
async function convertAudioToText(audioData) {

  // Convert the audio data to MP3 format
  const mp3AudioData = await convertAudioToMp3(audioData);

  // Write the MP3 audio data to a file
  const outputPath = '/tmp/'+random+'output.mp3';
  fs.writeFileSync(outputPath, mp3AudioData);


  // Transcribe the audio using the OpenAI API
  const response = await openai.audio.translations.create({ //translate rather than using .transcription.create, by default it is set to english
    model: "whisper-1",
    file: fs.createReadStream(outputPath),
  });
  
  // Delete the temporary file
  fs.unlinkSync(outputPath);
  // The API response contains the transcribed text
  const transcribedText = response.text;
  return transcribedText;
}

// This function converts audio data to MP3 format using ffmpeg
async function convertAudioToMp3(audioData) {

  // Write the audio data to a file
  const inputPath = '/tmp/'+random+'input.webm';
  fs.writeFileSync(inputPath, audioData);

  // Convert the audio to MP3 using ffmpeg
  const outputPath = '/tmp/'+random+'output.mp3';
  // console.log(process.env)
  // console.log(`ffmpeg -y -i ${inputPath} ${outputPath} > /dev/null 2>&1`);
  execSync(`ffmpeg -y -i ${inputPath} ${outputPath} > /dev/null 2>&1`);

  // Read the converted audio data
  const mp3AudioData = fs.readFileSync(outputPath);

  // Delete the temporary files
  fs.unlinkSync(inputPath);
  fs.unlinkSync(outputPath);

  return mp3AudioData;
}