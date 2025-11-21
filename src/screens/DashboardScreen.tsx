import React, { useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import VideoDetailBottomSheet from '../components/VideoDetail/VideoDetailBottomSheet';

interface VideoItem {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  category: string;
  description: string;
  videoUrl: string;
  instructor: string;
  level: string;
  calories: string;
}

const sampleVideos: VideoItem[] = [
  {
    id: '1',
    title: 'Full Body HIIT Workout',
    duration: '30 min',
    thumbnail: 'https://example.com/thumbnail1.jpg',
    category: 'HIIT',
    description: 'High-intensity interval training workout that targets your entire body. Perfect for burning calories and building strength.',
    videoUrl: 'https://example.com/videos/hiit-workout.mp4',
    instructor: 'Sarah Johnson',
    level: 'Intermediate',
    calories: '300',
  },
  {
    id: '2',
    title: 'Yoga for Beginners',
    duration: '45 min',
    thumbnail: 'https://example.com/thumbnail2.jpg',
    category: 'Yoga',
    description: 'A gentle introduction to basic yoga poses and breathing techniques. Great for improving flexibility and reducing stress.',
    videoUrl: 'https://example.com/videos/yoga-beginners.mp4',
    instructor: 'Michael Chen',
    level: 'Beginner',
    calories: '150',
  },
  // Add more sample videos
];

const DashboardScreen = () => {
  const [selectedVideo, setSelectedVideo] = React.useState<VideoItem | null>(null);
  const [isBottomSheetVisible, setIsBottomSheetVisible] = React.useState(false);

  const handleSearch = (text: string) => {
    // TODO: Implement search functionality
    console.log('Searching:', text);
  };

  const handleVideoPress = useCallback((video: VideoItem) => {
    setSelectedVideo(video);
    setIsBottomSheetVisible(true);
  }, []);

  const handleCloseBottomSheet = useCallback(() => {
    setIsBottomSheetVisible(false);
  }, []);

  console.log(selectedVideo)

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Header username="John" />
      <SearchBar onSearch={handleSearch} />
      
      <ScrollView style={styles.content}>
        <View style={styles.startTrainingSection}>
          <Text style={styles.sectionTitle}>Start Training</Text>
          <TouchableOpacity style={styles.startButton}>
            <Text style={styles.startButtonText}>Begin Workout</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Featured Workouts</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.videosRow}>
          {sampleVideos.map((video) => (
            <TouchableOpacity 
              key={video.id} 
              style={styles.videoCard}
              onPress={() => handleVideoPress(video)}
            >
              <View style={styles.thumbnailContainer}>
                <Image
                  source={{ uri: video.thumbnail }}
                  style={styles.thumbnail}
                  resizeMode="cover"
                />
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>{video.duration}</Text>
                </View>
              </View>
              <Text style={styles.videoTitle}>{video.title}</Text>
              <Text style={styles.videoCategory}>{video.category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>All Workouts</Text>
        <View style={styles.videoGrid}>
          {sampleVideos.map((video) => (
            <TouchableOpacity 
              key={video.id} 
              style={styles.videoGridCard}
              onPress={() => handleVideoPress(video)}
            >
              <View style={styles.thumbnailContainer}>
                <Image
                  source={{ uri: video.thumbnail }}
                  style={styles.thumbnailGrid}
                  resizeMode="cover"
                />
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>{video.duration}</Text>
                </View>
              </View>
              <Text style={styles.videoTitleGrid}>{video.title}</Text>
              <Text style={styles.videoCategoryGrid}>{video.category}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {selectedVideo && (
        <VideoDetailBottomSheet
          isVisible={isBottomSheetVisible}
          video={selectedVideo}
          onClose={handleCloseBottomSheet}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
  startTrainingSection: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  startButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  videosRow: {
    paddingHorizontal: 20,
  },
  videoCard: {
    width: 200,
    marginRight: 15,
    marginBottom: 15,
  },
  thumbnailContainer: {
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  thumbnailGrid: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  durationText: {
    color: '#fff',
    fontSize: 12,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  videoCategory: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  videoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
  },
  videoGridCard: {
    width: '45%',
    marginHorizontal: '2.5%',
    marginBottom: 20,
  },
  videoTitleGrid: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  videoCategoryGrid: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});

export default DashboardScreen;