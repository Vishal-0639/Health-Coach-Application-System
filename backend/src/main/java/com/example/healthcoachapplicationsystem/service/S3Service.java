package com.example.healthcoachapplicationsystem.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import java.io.File;
import java.io.IOException;
import java.net.URI;
import java.util.UUID;

@Service
public class S3Service {

    @Autowired
    private S3Client s3Client;

    @Value("${aws.bucket-name}")
    private String bucketName;

    @Value("${aws.region}")
    private String region;

    @Value("${aws.access-key}")
    private String accessKey;

    @Value("${aws.secret-key}")
    private String secretKey;

    public boolean isS3Configured() {
        return accessKey != null && !accessKey.trim().isEmpty() && !accessKey.equals("dummy-access-key") &&
               secretKey != null && !secretKey.trim().isEmpty() && !secretKey.equals("dummy-secret-key") &&
               bucketName != null && !bucketName.trim().isEmpty() && !bucketName.equals("dummy-bucket");
    }

    public String uploadFile(Long applicationId, MultipartFile file) throws IOException {
        String originalFileName = file.getOriginalFilename();
        if (originalFileName == null) {
            originalFileName = "unnamed";
        }
        originalFileName = originalFileName.replaceAll("[^a-zA-Z0-9._-]", "_");

        if (isS3Configured()) {
            String uniqueId = UUID.randomUUID().toString();
            String objectKey = "applications/" + applicationId + "/documents/" + uniqueId + "-" + originalFileName;

            PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                    .bucket(bucketName)
                    .key(objectKey)
                    .contentType(file.getContentType())
                    .build();

            s3Client.putObject(putObjectRequest, RequestBody.fromInputStream(file.getInputStream(), file.getSize()));

            return String.format("https://%s.s3.%s.amazonaws.com/%s", bucketName, region, objectKey);
        } else {
            // Local Storage Fallback
            String uniqueId = UUID.randomUUID().toString();
            File uploadDir = new File("uploads/applications/" + applicationId + "/documents").getAbsoluteFile();
            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }

            File targetFile = new File(uploadDir, uniqueId + "-" + originalFileName);
            java.nio.file.Files.copy(file.getInputStream(), targetFile.toPath(), java.nio.file.StandardCopyOption.REPLACE_EXISTING);

            return ServletUriComponentsBuilder.fromCurrentContextPath()
                    .path("/uploads/applications/")
                    .path(applicationId.toString())
                    .path("/documents/")
                    .path(uniqueId + "-" + originalFileName)
                    .toUriString();
        }
    }

    public void deleteFile(String fileUrl) {
        if (fileUrl == null) return;

        if (isS3Configured()) {
            try {
                String objectKey = extractKeyFromUrl(fileUrl);
                DeleteObjectRequest deleteObjectRequest = DeleteObjectRequest.builder()
                        .bucket(bucketName)
                        .key(objectKey)
                        .build();
                s3Client.deleteObject(deleteObjectRequest);
            } catch (Exception e) {
                System.err.println("Warning: Failed to delete object from S3: " + e.getMessage());
            }
        } else {
            // Local Storage Deletion
            try {
                int uploadsIndex = fileUrl.indexOf("/uploads/");
                if (uploadsIndex != -1) {
                    String relativePath = fileUrl.substring(uploadsIndex + "/uploads/".length());
                    File file = new File("uploads", relativePath);
                    if (file.exists()) {
                        file.delete();
                    }
                }
            } catch (Exception e) {
                System.err.println("Warning: Failed to delete local file: " + e.getMessage());
            }
        }
    }

    private String extractKeyFromUrl(String fileUrl) {
        try {
            String prefix = bucketName + ".s3";
            int index = fileUrl.indexOf(prefix);
            if (index != -1) {
                int slashIndex = fileUrl.indexOf("/", index);
                if (slashIndex != -1) {
                    return fileUrl.substring(slashIndex + 1);
                }
            }

            URI uri = new URI(fileUrl);
            String path = uri.getPath();
            if (path.startsWith("/")) {
                path = path.substring(1);
            }
            return path;
        } catch (Exception e) {
            return fileUrl;
        }
    }
}
