import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  useColorScheme,
  Pressable,
  Modal,
  TextInput,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import * as FileSystem from 'expo-file-system';
import { Card, CardTitle, CardSub } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { UploadDocCard } from '@/components/widgets/UploadDocCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { useDocumentsStore } from '@/lib/store';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';

export default function DocumentsScreen() {
  const { documents, removeDocument } = useDocumentsStore();
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [previewModalVisible, setPreviewModalVisible] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<string | null>(null);

  const allTags = Array.from(new Set(documents.flatMap((doc) => doc.tags)));

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      searchQuery === '' ||
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTag = selectedTag === null || doc.tags.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handlePreview = async (uri: string) => {
    // For PDF preview, we'd need react-native-pdf
    // This is a placeholder that shows the file info
    setPreviewDoc(uri);
    setPreviewModalVisible(true);
  };

  const handleShare = (doc: { name: string; uri: string }) => {
    // Placeholder for share functionality
    // Would use expo-sharing in a real implementation
    console.log('Share:', doc.name);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
      }
    >
      <UploadDocCard />

      <Card>
        <CardTitle>My Documents</CardTitle>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              color: colors.text,
              fontSize: 14 * fontScale,
            },
          ]}
          placeholder="Search documents or tags..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
          accessibilityLabel="Search documents"
        />

        {allTags.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tagsContainer}
          >
            <Pressable
              onPress={() => setSelectedTag(null)}
              style={[
                styles.tagButton,
                selectedTag === null && {
                  backgroundColor: colors.primary,
                },
                {
                  borderColor: colors.border,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Show all documents"
            >
              <Text
                style={[
                  styles.tagText,
                  {
                    color: selectedTag === null ? '#FFFFFF' : colors.text,
                    fontSize: 12 * fontScale,
                  },
                ]}
              >
                All
              </Text>
            </Pressable>
            {allTags.map((tag) => (
              <Pressable
                key={tag}
                onPress={() => setSelectedTag(tag)}
                style={[
                  styles.tagButton,
                  selectedTag === tag && {
                    backgroundColor: colors.primary,
                  },
                  {
                    borderColor: colors.border,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Filter by ${tag} tag`}
              >
                <Text
                  style={[
                    styles.tagText,
                    {
                      color: selectedTag === tag ? '#FFFFFF' : colors.text,
                      fontSize: 12 * fontScale,
                    },
                  ]}
                >
                  #{tag}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        )}

        {filteredDocuments.length === 0 ? (
          <View style={styles.emptyState}>
            <Text
              style={[
                styles.emptyText,
                {
                  color: colors.textSecondary,
                  fontSize: 14 * fontScale,
                  textAlign: 'center',
                },
              ]}
            >
              {documents.length === 0
                ? 'No documents uploaded yet. Upload your first document above!'
                : 'No documents match your search.'}
            </Text>
          </View>
        ) : (
          filteredDocuments.map((doc) => (
            <View
              key={doc.id}
              style={[
                styles.docItem,
                {
                  backgroundColor: colors.primarySoft,
                  borderColor: colors.border,
                },
              ]}
            >
              <View style={styles.docInfo}>
                <Text
                  style={[
                    styles.docName,
                    {
                      color: colors.text,
                      fontSize: 16 * fontScale,
                      fontWeight: '600',
                    },
                  ]}
                  numberOfLines={1}
                >
                  {doc.name}
                </Text>
                <View style={styles.docMeta}>
                  <Text
                    style={[
                      styles.docMetaText,
                      {
                        color: colors.textSecondary,
                        fontSize: 12 * fontScale,
                      },
                    ]}
                  >
                    {formatFileSize(doc.size)} •{' '}
                    {new Date(doc.uploadedAt).toLocaleDateString()}
                  </Text>
                </View>
                {doc.tags.length > 0 && (
                  <View style={styles.docTags}>
                    {doc.tags.map((tag) => (
                      <Badge key={tag} variant="primary" size="sm" style={styles.tagBadge}>
                        #{tag}
                      </Badge>
                    ))}
                  </View>
                )}
              </View>
              <View style={styles.docActions}>
                <Button
                  variant="outline"
                  size="sm"
                  onPress={() => handlePreview(doc.uri)}
                  style={styles.actionButton}
                  accessibilityLabel={`Preview ${doc.name}`}
                >
                  View
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onPress={() => handleShare(doc)}
                  style={styles.actionButton}
                  accessibilityLabel={`Share ${doc.name}`}
                >
                  Share
                </Button>
              </View>
            </View>
          ))
        )}
      </Card>

      <Modal
        visible={previewModalVisible}
        animationType="slide"
        onRequestClose={() => setPreviewModalVisible(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: colors.bg }]}>
          <View style={styles.modalHeader}>
            <Button
              variant="ghost"
              onPress={() => setPreviewModalVisible(false)}
              accessibilityLabel="Close preview"
            >
              Close
            </Button>
            <Text
              style={[
                styles.modalTitle,
                {
                  color: colors.text,
                  fontSize: 18 * fontScale,
                  fontWeight: '700',
                },
              ]}
            >
              Document Preview
            </Text>
            <View style={{ width: 60 }} />
          </View>
          <View style={styles.modalContent}>
            <Text
              style={[
                styles.previewText,
                {
                  color: colors.textSecondary,
                  fontSize: 14 * fontScale,
                },
              ]}
            >
              PDF preview would appear here. Install react-native-pdf for full PDF viewing
              support.
            </Text>
            {previewDoc && (
              <Text
                style={[
                  styles.previewPath,
                  {
                    color: colors.textSecondary,
                    fontSize: 12 * fontScale,
                    marginTop: 12,
                  },
                ]}
              >
                {previewDoc}
              </Text>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  searchInput: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 12,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  tagButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  docItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  docInfo: {
    flex: 1,
    marginRight: 12,
  },
  docName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  docMeta: {
    marginBottom: 8,
  },
  docMetaText: {
    fontSize: 12,
  },
  docTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagBadge: {
    marginRight: 4,
  },
  docActions: {
    gap: 8,
    justifyContent: 'center',
  },
  actionButton: {
    minWidth: 60,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.06)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  modalContent: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewText: {
    textAlign: 'center',
  },
  previewPath: {
    textAlign: 'center',
    marginTop: 12,
    fontFamily: 'monospace',
  },
});
