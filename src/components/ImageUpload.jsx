function ImageUpload() {

    return (
        <div class="form-group">
            <label for="postImage">Image (optional)</label>
            <div class="image-upload-container">
                <div
                    id="imagePreview"
                    class="image-preview"
                ></div>
                <div class="upload-button-container">
                    <label
                        for="imageUpload"
                        class="upload-button"
                    >
                        <i
                            class="fas fa-cloud-upload-alt"
                        ></i>
                        Upload Image
                    </label>
                    <input
                        type="file"
                        id="imageUpload"
                        accept="image/*"
                        hidden
                    />
                </div>
            </div>
        </div>
    )
}

export default ImageUpload