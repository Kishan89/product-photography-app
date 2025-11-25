import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { monochromeTemplates, templateSuggestions } from '../data/mockData';
import { Template } from '../types';

const profileImage = require('../assets/images/profile.jpeg');

export default function PhotographyScreen() {
  const [searchText, setSearchText] = useState('');
  const [promptText, setPromptText] = useState('');
  const [templates, setTemplates] = useState(templateSuggestions);
  const [monoTemplates, setMonoTemplates] = useState(monochromeTemplates);

  const handleTemplateSelect = (id: string, isMono: boolean = false) => {
    if (isMono) {
      setMonoTemplates(prev =>
        prev.map(t => ({ ...t, isSelected: t.id === id }))
      );
      setTemplates(prev => prev.map(t => ({ ...t, isSelected: false })));
    } else {
      setTemplates(prev =>
        prev.map(t => ({ ...t, isSelected: t.id === id }))
      );
      setMonoTemplates(prev => prev.map(t => ({ ...t, isSelected: false })));
    }
  };

  const renderTemplate = (item: Template, isMono: boolean = false) => (
    <TouchableOpacity
      style={styles.templateItem}
      onPress={() => handleTemplateSelect(item.id, isMono)}
    >
      <Image source={{ uri: item.image }} style={styles.templateImage} />
      {item.isSelected && (
        <View style={styles.selectedBadge}>
          <Ionicons name="checkmark-circle" size={24} color="#00FF00" />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1D1E" translucent={false} />
      
      {/* Custom Status Bar */}
      <View style={styles.statusBar} />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.headerSection}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Photography</Text>
            <Image
              source={profileImage}
              style={styles.profileImage}
            />
          </View>

          {/* Navigation Tabs */}
          <View style={styles.tabsContainer}>
            <TouchableOpacity style={styles.tab}>
              <Ionicons name="home-outline" size={20} color="#666" />
              <Text style={styles.tabText}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Ionicons name="videocam-outline" size={20} color="#666" />
              <Text style={styles.tabText}>Videos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tab, styles.activeTab]}>
              <Ionicons name="camera-outline" size={20} color="#00D9FF" />
              <Text style={[styles.tabText, styles.activeTabText]}>Photography</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Ionicons name="play-outline" size={20} color="#666" />
              <Text style={styles.tabText}>In action</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Ionicons name="briefcase-outline" size={20} color="#666" />
              <Text style={styles.tabText}>Commercial</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for keyword, flowers..."
            placeholderTextColor="#666"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Prompt Input */}
        <View style={styles.promptContainer}>
          <TextInput
            style={styles.promptInput}
            placeholder="Describe the scene around your product..."
            placeholderTextColor="#666"
            value={promptText}
            onChangeText={setPromptText}
            multiline
          />
          <TouchableOpacity style={styles.magicButton}>
            <Ionicons name="sparkles" size={20} color="#00FF00" />
          </TouchableOpacity>
        </View>

        {/* Template Suggestions */}
        <Text style={styles.sectionTitle}>Or try suggested templates</Text>
        <FlatList
          data={templates}
          renderItem={({ item }) => renderTemplate(item)}
          keyExtractor={item => item.id}
          numColumns={3}
          scrollEnabled={false}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridContainer}
        />

        {/* Monochrome Section */}
        <Text style={styles.sectionTitle}>Monochrome</Text>
        <FlatList
          data={monoTemplates}
          renderItem={({ item }) => renderTemplate(item, true)}
          keyExtractor={item => item.id}
          numColumns={3}
          scrollEnabled={false}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridContainer}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  statusBar: {
    width: 412,
    height: 24,
    backgroundColor: '#1A1D1E',
  },
  headerSection: {
    height: 128,
    backgroundColor: '#1A1D1E',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    marginTop: 16,
    paddingHorizontal: 17,
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
  profileImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 17,
    height: 49,
    marginTop: 16,
    gap: 6,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    minWidth: 60,
  },
  activeTab: {
    backgroundColor: '#1A1D1E',
  },
  tabText: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
  activeTabText: {
    color: '#00D9FF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#343839',
    borderRadius: 12,
    marginHorizontal: 17,
    marginTop: 16,
    height: 42,
    paddingHorizontal: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    height: 42,
  },
  promptContainer: {
    position: 'relative',
    backgroundColor: '#000000',
    borderRadius: 12,
    marginHorizontal: 17,
    marginTop: 24,
    height: 94,
    paddingTop: 12,
    paddingRight: 12,
    paddingBottom: 10,
    paddingLeft: 16,
    borderWidth: 1,
    borderColor: '#343839',
  },
  promptInput: {
    color: '#fff',
    fontSize: 14,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  magicButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    padding: 4,
  },
  sectionTitle: {
    fontSize: 14,
    color: '#fff',
    marginLeft: 17,
    marginTop: 20,
    marginBottom: 12,
  },
  gridContainer: {
    paddingHorizontal: 17,
  },
  gridRow: {
    gap: 8,
    marginBottom: 8,
  },
  templateItem: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  templateImage: {
    width: '100%',
    height: '100%',
  },
  selectedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 12,
  },
});
