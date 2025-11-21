import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Video } from 'react-native-video';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/Ionicons';

interface VideoDetailProps {
  isVisible: boolean;
  video: {
    id: string;
    title: string;
    description: string;
    videoUrl: string;
    duration: string;
    instructor: string;
    level: string;
    calories: string;
  };
  onClose: () => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const VIDEO_HEIGHT = (SCREEN_WIDTH * 9) / 16; // 16:9 aspect ratio

const VideoDetailBottomSheet: React.FC<VideoDetailProps> = ({
  isVisible,
  video,
  onClose,
}) => {
  console.log(isVisible, 'isVisible')
  return (
    <Modal
      isVisible={true}
      // onBackdropPress={onClose}
      // onBackButtonPress={onClose}
      // onSwipeComplete={onClose}
      swipeDirection="up"
      style={styles.modal}
    // propagateSwipe
    >
      <View style={styles.container}>
        <View style={styles.videoContainer}>
          <Video
            source={{ uri: video.videoUrl }}
            style={styles.video}
            resizeMode="cover"
            controls={true}
          />
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Icon name="close" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.contentContainer}>
          <Text style={styles.title}>{video.title}</Text>

          <View style={styles.metaInfo}>
            <View style={styles.metaItem}>
              <Icon name="time-outline" size={20} color="#666" />
              <Text style={styles.metaText}>{video.duration}</Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="fitness-outline" size={20} color="#666" />
              <Text style={styles.metaText}>{video.level}</Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="flame-outline" size={20} color="#666" />
              <Text style={styles.metaText}>{video.calories} cal</Text>
            </View>
          </View>

          <View style={styles.instructorSection}>
            <Icon name="person-circle-outline" size={24} color="#000" />
            <Text style={styles.instructorText}>
              Instructor: <Text style={styles.instructorName}>{video.instructor}</Text>
            </Text>
          </View>

          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{video.description}</Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    // flex: 1,
    margin: 0,
    justifyContent: 'flex-end',
    backgroundColor: "red",
    height:500,
    width:500
  },
  container: {
    flex: 1,
  },
  videoContainer: {
    width: SCREEN_WIDTH,
    height: VIDEO_HEIGHT,
    backgroundColor: '#000',
    position: 'relative',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  metaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#666',
  },
  instructorSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  instructorText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#666',
  },
  instructorName: {
    color: '#000',
    fontWeight: '600',
  },
  descriptionSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
});

export default VideoDetailBottomSheet;