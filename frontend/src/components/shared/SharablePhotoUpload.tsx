import React, { useRef, useState, useCallback } from "react";
import { FaUser, FaCamera } from "react-icons/fa";
import { PhotoUploadProps } from "../../types/types";

const PhotoUpload: React.FC<PhotoUploadProps> = ({
  maxImages = 1,
  maxSizeMB = 5,
  acceptedTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"],
  onImagesChange,
  initialPreviews = [],
  placeholder,
  error,
  disabled = false,
  className = "",
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [previews, setPreviews] = useState<string[]>(initialPreviews);
  const [images, setImages] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isMultiple = maxImages > 1;
  const hasImages = previews.length > 0;
  const canAddMore = previews.length < maxImages;

  // Generate default placeholder text
  const getPlaceholderText = () => {
    if (placeholder) return placeholder;
    if (isMultiple) {
      return `Click to upload or drag and drop (${previews.length}/${maxImages})`;
    }
    return "Click to upload or drag and drop";
  };

  const validateFile = (file: File): string | null => {
    if (!acceptedTypes.includes(file.type)) {
      return `Invalid file type. Accepted: ${acceptedTypes.join(", ")}`;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      return `File too large. Max size: ${maxSizeMB}MB`;
    }
    return null;
  };

  const processFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const newImages: File[] = [];
    const newPreviews: string[] = [];
    let errorMessage = "";

    // Check if we can add more files
    const availableSlots = maxImages - previews.length;
    const filesToProcess = fileArray.slice(0, availableSlots);

    filesToProcess.forEach((file) => {
      const validationError = validateFile(file);
      if (validationError) {
        errorMessage = validationError;
        return;
      }

      newImages.push(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const preview = e.target?.result as string;
        newPreviews.push(preview);
        
        // Update state when all files are processed
        if (newPreviews.length === filesToProcess.length) {
          const updatedImages = isMultiple ? [...images, ...newImages] : newImages;
          const updatedPreviews = isMultiple ? [...previews, ...newPreviews] : newPreviews;
          
          setImages(updatedImages);
          setPreviews(updatedPreviews);
          onImagesChange(updatedImages, updatedPreviews);
        }
      };
      reader.readAsDataURL(file);
    });

    if (errorMessage) {
      // Handle error (you might want to pass this up to parent component)
      console.error(errorMessage);
    }
  }, [images, previews, maxImages, isMultiple, onImagesChange]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      processFiles(files);
    }
  };

  const handleDivClick = () => {
    if (!disabled && canAddMore) {
      fileInputRef.current?.click();
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled && canAddMore) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (!disabled && canAddMore) {
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        processFiles(files);
      }
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    
    setImages(newImages);
    setPreviews(newPreviews);
    onImagesChange(newImages, newPreviews);
  };

  const getBorderClass = () => {
    if (error) return 'border-red-400 bg-red-50';
    if (isDragOver) return 'border-blue-500 bg-blue-100';
    if (hasImages && !isMultiple) return 'border-green-400 bg-green-50';
    return 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50';
  };

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <label className="text-div-primary text-xl font-semibold">{label}</label>
      
      {/* Multiple images grid */}
      {isMultiple && hasImages && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          {previews.map((preview, index) => (
            <div key={index} className="relative group">
              <img
                src={preview}
                alt={`Preview ${index + 1}`}
                className="w-full h-24 object-cover rounded-lg border-2 border-gray-300"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload area */}
      {(canAddMore || (!isMultiple && !hasImages)) && (
        <div
          className={`border-3 border-dashed rounded-lg p-4 text-center cursor-pointer transition-all duration-300 ${getBorderClass()} ${
            disabled ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          onClick={handleDivClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center gap-4">
            {error ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl">
                  <FaCamera />
                </div>
                <p className="text-red-600 font-semibold">{error}</p>
                <p className="text-sm text-gray-500">Click to try again</p>
              </div>
            ) : !isMultiple && hasImages ? (
              <div className="flex flex-col items-center gap-4">
                <img
                  src={previews[0]}
                  alt="Preview"
                  className="w-24 h-24 rounded-full object-cover object-center border-4 border-white shadow-lg"
                />
                <p className="text-green-600 font-semibold">Image uploaded successfully!</p>
                <p className="text-sm text-gray-500">Click to change</p>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl">
                  <FaCamera />
                </div>
                <div className="text-gray-600">
                  <p className="font-semibold">{getPlaceholderText()}</p>
                  <p className="text-sm text-gray-500">
                    {acceptedTypes.map(type => type.split('/')[1].toUpperCase()).join(', ')} up to {maxSizeMB}MB
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes.join(',')}
        multiple={isMultiple}
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />
    </div>
  );
};

export default PhotoUpload;