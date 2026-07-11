<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class SupabaseStorageService
{
    protected $projectUrl;
    protected $serviceKey;
    protected $bucket = 'reports';

    public function __construct()
    {
        $this->projectUrl = 'https://xeyoopyyakgvyodbnudb.supabase.co';
        // Use service role secret for admin access (like file upload/creation)
        $this->serviceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhleW9vcHl5YWtndnlvZGJudWRiIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MzcwOTY2OCwiZXhwIjoyMDk5Mjg1NjY4fQ.tY-UKDv8NDgHv19muz5hAW2rQeI4jiA8ixts4kQOHBo';
    }

    /**
     * Ensure the bucket exists.
     */
    public function ensureBucketExists(): bool
    {
        try {
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->serviceKey,
                'apikey' => $this->serviceKey,
            ])->get("{$this->projectUrl}/storage/v1/bucket/{$this->bucket}");

            if ($response->successful()) {
                return true;
            }

            // Create bucket if it doesn't exist
            $createResponse = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->serviceKey,
                'apikey' => $this->serviceKey,
                'Content-Type' => 'application/json',
            ])->post("{$this->projectUrl}/storage/v1/bucket", [
                'id' => $this->bucket,
                'name' => $this->bucket,
                'public' => true,
            ]);

            return $createResponse->successful();
        } catch (\Exception $e) {
            Log::error("Failed to check/create Supabase Storage bucket: " . $e->getMessage());
            return false;
        }
    }

    /**
     * Upload a file payload to Supabase Storage.
     * Returns the public URL if successful.
     */
    public function uploadFile(string $filename, string $fileContents): ?string
    {
        $this->ensureBucketExists();

        try {
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->serviceKey,
                'apikey' => $this->serviceKey,
                'Content-Type' => 'application/pdf',
                'x-upsert' => 'true'
            ])->withBody($fileContents, 'application/pdf')
              ->post("{$this->projectUrl}/storage/v1/object/{$this->bucket}/{$filename}");

            if ($response->successful()) {
                // Return the public URL of the uploaded file
                return "{$this->projectUrl}/storage/v1/object/public/{$this->bucket}/{$filename}";
            }

            Log::error("Failed to upload file to Supabase Storage: " . $response->body());
            return null;
        } catch (\Exception $e) {
            Log::error("Exception uploading file to Supabase Storage: " . $e->getMessage());
            return null;
        }
    }
}
