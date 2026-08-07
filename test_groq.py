import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv(override=True)
api_key = os.getenv("GROQ_API_KEY", "")
print("API Key loaded:", bool(api_key))

try:
    client = Groq(api_key=api_key)
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": "Hello"}],
        max_tokens=512,
        temperature=0.7,
    )
    print("Success:", response.choices[0].message.content.strip())
except Exception as e:
    print("Exception:", str(e))
