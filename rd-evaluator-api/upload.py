from huggingface_hub import HfApi
import os

api   = HfApi()
token = os.environ.get("HF_TOKEN")        # paste your token
repo  =  os.environ.get("HF_Username")  # your HF username

files = [
    "app.py",
    "requirements.txt",
    "Dockerfile",
    "feasibility_model.pkl",
    "embeddings.npy"
]

for file in files:
    if os.path.exists(file):
        print(f"Uploading {file}...")
        api.upload_file(
            path_or_fileobj=file,
            path_in_repo=file,
            repo_id=repo,
            repo_type="space",
            token=token
        )
        print(f"✅ {file} done!")
    else:
        print(f"❌ {file} not found!")

print("\n🚀 Done! Check your Space.")