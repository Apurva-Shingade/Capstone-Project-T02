import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

/**
 * Expected response shape from your future backend AI model API.
 */
interface DiagnosisResult {
  cropName: string;
  diseaseName: string;
  isHealthy: boolean;
  confidence: number; // 0 to 100
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
}

/**
 * TODO: Replace this URL with your actual backend endpoint once your
 * team deploys the trained crop disease detection model (e.g., FastAPI / Flask / Node).
 */
const DISEASE_DETECTION_API_URL = '';

export default function CropDiseaseDetectorScreen() {
  const router = useRouter();

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const resetAnalysis = () => {
    setErrorMessage(null);
    setResult(null);
  };

  // Pick image from device gallery (JPG, JPEG, PNG)
  const handlePickImage = async () => {
    resetAnalysis();

    if (Platform.OS !== 'web') {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          'Permission Required',
          'Please allow access to your photos to upload a crop leaf image.'
        );
        return;
      }
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.9,
    });

    if (!pickerResult.canceled && pickerResult.assets.length > 0) {
      const asset = pickerResult.assets[0];
      setSelectedImage(asset.uri);
      setImageName(asset.fileName || 'crop-leaf.jpg');
    }
  };

  // Capture image using device camera
  const handleCaptureImage = async () => {
    resetAnalysis();

    if (Platform.OS === 'web') {
      // On web, camera capture typically falls back to file input / picker
      handlePickImage();
      return;
    }

    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Camera Permission Required',
        'Please allow camera access to capture a crop leaf photo.'
      );
      return;
    }

    const cameraResult = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.9,
    });

    if (!cameraResult.canceled && cameraResult.assets.length > 0) {
      const asset = cameraResult.assets[0];
      setSelectedImage(asset.uri);
      setImageName(asset.fileName || 'captured-leaf.jpg');
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImageName(null);
    resetAnalysis();
  };

  /**
   * API integration point for AI disease prediction.
   * No fake/hardcoded results are returned.
   */
  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    resetAnalysis();

    try {
      if (!DISEASE_DETECTION_API_URL) {
        throw new Error(
          'AI backend API is not connected yet. Connect DISEASE_DETECTION_API_URL to your trained crop disease model endpoint to get real predictions.'
        );
      }

      const formData = new FormData();
      formData.append('image', {
        uri: selectedImage,
        name: imageName || 'leaf.jpg',
        type: 'image/jpeg',
      } as unknown as Blob);

      const response = await fetch(DISEASE_DETECTION_API_URL, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Analysis failed with status ${response.status}.`);
      }

      const data: DiagnosisResult = await response.json();
      setResult(data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to analyze the image right now. Please try again.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* A. Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace('/(tabs)');
            }
          }}
          accessibilityRole="button"
          accessibilityLabel="Back to Dashboard"
        >
          <Ionicons name="arrow-back" size={18} color="#111827" />
          <Text style={styles.backButtonText}>Back to Dashboard</Text>
        </Pressable>

        <Text style={styles.title}>AI Crop Disease Detector</Text>
        <Text style={styles.subtitle}>
          Identify crop diseases with the help of Artificial Intelligence.
        </Text>
      </View>

      {/* Main Content Wrapper */}
      <View style={styles.body}>
        {/* B. Image Upload Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Upload Crop Leaf Image</Text>
          <Text style={styles.cardHelper}>
            Supported formats: JPG, JPEG, PNG
          </Text>

          {selectedImage ? (
            <View style={styles.previewWrapper}>
              <Image
                source={{ uri: selectedImage }}
                style={styles.previewImage}
                resizeMode="cover"
              />
              {imageName ? (
                <Text style={styles.fileName} numberOfLines={1}>
                  {imageName}
                </Text>
              ) : null}

              <View style={styles.previewActions}>
                <Pressable
                  style={[styles.secondaryButton, styles.flexButton]}
                  onPress={handlePickImage}
                >
                  <Ionicons name="refresh-outline" size={18} color="#16A34A" />
                  <Text style={styles.secondaryButtonText}>Replace</Text>
                </Pressable>

                <Pressable
                  style={[styles.removeButton, styles.flexButton]}
                  onPress={handleRemoveImage}
                >
                  <Ionicons name="trash-outline" size={18} color="#DC2626" />
                  <Text style={styles.removeButtonText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View style={styles.uploadBox}>
              <Ionicons name="leaf-outline" size={44} color="#16A34A" />
              <Text style={styles.uploadBoxTitle}>
                Select or capture a clear photo of the leaf
              </Text>
              <Text style={styles.uploadBoxSubtext}>
                Use good lighting and focus on the affected area.
              </Text>

              <View style={styles.uploadButtonsRow}>
                <Pressable
                  style={[styles.primaryOutlineButton, styles.flexButton]}
                  onPress={handlePickImage}
                >
                  <Ionicons name="image-outline" size={18} color="#16A34A" />
                  <Text style={styles.secondaryButtonText}>Upload Image</Text>
                </Pressable>

                <Pressable
                  style={[styles.primaryOutlineButton, styles.flexButton]}
                  onPress={handleCaptureImage}
                >
                  <Ionicons name="camera-outline" size={18} color="#16A34A" />
                  <Text style={styles.secondaryButtonText}>Use Camera</Text>
                </Pressable>
              </View>
            </View>
          )}

          {/* C. Analyze Button */}
          <Pressable
            style={[
              styles.analyzeButton,
              (!selectedImage || isAnalyzing) && styles.analyzeButtonDisabled,
            ]}
            onPress={handleAnalyze}
            disabled={!selectedImage || isAnalyzing}
          >
            {isAnalyzing ? (
              <View style={styles.loadingRow}>
                <ActivityIndicator size="small" color="#FFFFFF" />
                <Text style={styles.analyzeButtonText}>Analyzing...</Text>
              </View>
            ) : (
              <View style={styles.loadingRow}>
                <Ionicons name="scan-outline" size={18} color="#FFFFFF" />
                <Text style={styles.analyzeButtonText}>
                  Analyze Crop Disease
                </Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* Error Message */}
        {errorMessage ? (
          <View style={styles.errorCard}>
            <Ionicons name="alert-circle-outline" size={22} color="#B45309" />
            <View style={styles.errorTextContainer}>
              <Text style={styles.errorTitle}>Analysis Notice</Text>
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          </View>
        ) : null}

        {/* D. AI Diagnosis Result */}
        {result ? (
          <View style={styles.card}>
            <View style={styles.resultHeader}>
              <View>
                <Text style={styles.resultLabel}>Detected Crop</Text>
                <Text style={styles.cropName}>{result.cropName}</Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  result.isHealthy ? styles.healthyBadge : styles.diseaseBadge,
                ]}
              >
                <Text
                  style={[
                    styles.statusBadgeText,
                    result.isHealthy
                      ? styles.healthyBadgeText
                      : styles.diseaseBadgeText,
                  ]}
                >
                  {result.isHealthy ? 'Healthy' : 'Disease Detected'}
                </Text>
              </View>
            </View>

            <View style={styles.summaryRow}>
              <View style={styles.summaryBox}>
                <Text style={styles.summaryLabel}>Prediction</Text>
                <Text style={styles.summaryValue}>{result.diseaseName}</Text>
              </View>
              <View style={styles.summaryBox}>
                <Text style={styles.summaryLabel}>Confidence</Text>
                <Text style={styles.summaryValue}>
                  {result.confidence.toFixed(1)}%
                </Text>
              </View>
            </View>

            <ResultListSection title="Symptoms" items={result.symptoms} />
            <ResultListSection title="Possible Causes" items={result.causes} />
            <ResultListSection
              title="Recommended Treatment"
              items={result.treatment}
            />
            <ResultListSection
              title="Prevention Methods"
              items={result.prevention}
            />
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

function ResultListSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  if (!items || items.length === 0) return null;

  return (
    <View style={styles.sectionBlock}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.map((item, index) => (
        <View key={`${title}-${index}`} style={styles.bulletRow}>
          <Text style={styles.bulletDot}>•</Text>
          <Text style={styles.bulletText}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  contentContainer: {
    paddingBottom: 32,
  },
  header: {
    paddingTop: Platform.OS === 'web' ? 28 : 56,
    paddingHorizontal: 20,
    paddingBottom: 24,
    maxWidth: 720,
    width: '100%',
    alignSelf: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    marginBottom: 16,
  },
  backButtonText: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    color: '#4B5563',
    fontSize: 15,
    lineHeight: 22,
  },
  body: {
    paddingHorizontal: 16,
    maxWidth: 720,
    width: '100%',
    alignSelf: 'center',
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  cardHelper: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 16,
  },
  uploadBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#86EFAC',
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    paddingVertical: 28,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  uploadBoxTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#14532D',
    marginTop: 10,
    textAlign: 'center',
  },
  uploadBoxSubtext: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 4,
    marginBottom: 18,
    textAlign: 'center',
  },
  uploadButtonsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  flexButton: {
    flex: 1,
  },
  primaryOutlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#16A34A',
    backgroundColor: '#FFFFFF',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#16A34A',
    backgroundColor: '#F0FDF4',
  },
  secondaryButtonText: {
    color: '#16A34A',
    fontSize: 14,
    fontWeight: '600',
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FCA5A5',
    backgroundColor: '#FEF2F2',
  },
  removeButtonText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '600',
  },
  previewWrapper: {
    marginBottom: 16,
  },
  previewImage: {
    width: '100%',
    height: 240,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  fileName: {
    fontSize: 13,
    color: '#09491c',
    marginTop: 8,
    marginBottom: 12,
  },
  previewActions: {
    flexDirection: 'row',
    gap: 10,
  },
  analyzeButton: {
    backgroundColor: '#16A34A',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  analyzeButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  analyzeButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  errorCard: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FCD34D',
    borderRadius: 12,
    padding: 14,
  },
  errorTextContainer: {
    flex: 1,
  },
  errorTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#92400E',
    marginBottom: 2,
  },
  errorText: {
    fontSize: 13,
    color: '#78350F',
    lineHeight: 19,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 12,
  },
  resultLabel: {
    fontSize: 12,
    color: '#6B7280',
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  cropName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  healthyBadge: {
    backgroundColor: '#DCFCE7',
  },
  diseaseBadge: {
    backgroundColor: '#FEE2E2',
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  healthyBadgeText: {
    color: '#166534',
  },
  diseaseBadgeText: {
    color: '#991B1B',
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  summaryBox: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  sectionBlock: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 4,
  },
  bulletDot: {
    fontSize: 15,
    color: '#16A34A',
    lineHeight: 20,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
});