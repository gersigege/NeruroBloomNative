import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, useColorScheme, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Card, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { useDocumentsStore } from '@/lib/store';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';

export function UploadDocCard() {
  const { addDocument } = useDocumentsStore();
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);
  const [isUploading, setIsUploading] = useState(false);
  const [tags, setTags] = useState('');

  const handleUpload = async () => {
    try {
      setIsUploading(true);
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        const tagList = tags
          .split(',')
          .map((t) => t.trim())
          .filter((t) => t.length > 0);

        addDocument({
          name: asset.name,
          uri: asset.uri,
          type: asset.mimeType || 'application/octet-stream',
          size: asset.size || 0,
          tags: tagList,
        });

        setTags('');
        Alert.alert('Success', 'Document uploaded successfully!');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to upload document. Please try again.');
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card>
      <CardTitle>Upload Document</CardTitle>
      <View style={styles.container}>
        <Input
          label="Tags (comma-separated, e.g., MRI, bloodwork)"
          value={tags}
          onChangeText={setTags}
          placeholder="#MRI, #bloodwork"
          style={styles.input}
        />
        <Button
          onPress={handleUpload}
          isLoading={isUploading}
          disabled={isUploading}
          style={styles.button}
          accessibilityLabel="Upload document"
          accessibilityHint="Opens document picker to select and upload a file"
        >
          {isUploading ? 'Uploading...' : 'Choose Document'}
        </Button>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginTop: 8,
  },
});
