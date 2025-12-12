import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  FlatList,
  InteractionManager,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import BottomSheetComponent from '../components/BottomSheet';
import BottomSheet from '@gorhom/bottom-sheet';
import Subscription from './Subscription';
import { colors } from '../utils/colors';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import MeetingCard from '../components/MeetingCard';
import { wp } from '../utils/sizes';
import VideoCard from '../components/VideoDetail/VideoCard';
import VideoSheet from './VideoSheet';
import { storage } from '../utils/storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { decript } from '../utils/decript';
import { useAxios } from '../hooks/useAxios';
import { debounce } from '../utils/debounce';

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
  thumbnailUrl: string;
  category: string;
  description: string;
  videoUrl: string;
  instructor: string;
  level: string;
  calories: string;
}

const DashboardScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const { fetchData, loading } = useAxios();
  const [selectedVideo, setSelectedVideo] = React.useState<VideoItem | null>(
    null,
  );
  const [subscription, setSubscription] = React.useState(false);
  const [puseVideio, stePuseVideio] = useState(false);
  console.log(puseVideio, 'puseVideiopuseVideio');

  const [catogorys, setCatogorys] = React.useState([]);
  const [selectedCatogory, setSelectedCatogory] = React.useState<any>();

  const [videos, setVideos] = React.useState<[]>();
  const [filteredVideos, setFilteredVideos] = React.useState([]);

  const handleSearch = debounce((text: string) => {
    setSelectedCatogory({ index: 0 });

    if (!text) {
      setFilteredVideos([]);
      return;
    }

    const filtered = videos?.filter(video =>
      video?.title?.toLowerCase().includes(text.toLowerCase()),
    );

    setFilteredVideos(filtered);
  }, 500);

  const handleVideoPress = useCallback((item?: VideoItem) => {
    setSelectedVideo(item);
    bottomSheetRef.current?.expand();
  }, []);

  const handleVideoClosePress = useCallback(() => {
    bottomSheetRef.current?.close();
  }, []);

  const validateSubscription = async () => {
    const userData = storage.getString('user-data');
    if (userData) {
      const obj: any = JSON.parse(userData);
      const isActive = obj?.isPlanActive === true;
      const status = obj?.paymentStatus || 'NO_PAYMENT';
      console.log(status, 'status');
      const message = obj?.paymentMessage || 'Pending for approval';
      if (!isActive) {
        // NO PAYMENT → open bottom sheet
        console.log(status === 'NO_PAYMENT' || status === 'NONE' || !status);
        if (status === 'NO_PAYMENT' || status === 'NONE' || !status) {
          setSubscription(true);
          await new Promise(resolve => setTimeout(resolve, 800));
          bottomSheetRef.current?.expand();
          return;
        }

        // PAYMENT PENDING OR REJECTED → go to status screen
        if (status === 'PENDING' || status === 'REJECTED') {
          navigation.navigate('RecieptScreen', {
            status,
            message,
          });
          return;
        }

        // ANY UNKNOWN STATUS → fallback to opening bottom sheet
        setSubscription(true);
        await new Promise(resolve => setTimeout(resolve, 800));
        bottomSheetRef.current?.expand();
        return;
      }

      // If ACTIVE → close bottom sheet
      setSubscription(false);
      bottomSheetRef.current?.close();
    }
  };

  const getContent = async (selection = null) => {
    const response = await fetchData({
      url: 'contents',
    });

    if (response?.contents && response?.contents?.length) {
      if (selection) {
        console.log(response?.contents);
        setVideos(
          response?.contents?.filter(va => va.category?._id === selection),
        );
      } else {
        setVideos(response?.contents);
      }
    }
  };

  const fetchHomeDatas = async () => {
    const catoforyResponse = await fetchData({
      url: 'categories/user',
    });
    if (catoforyResponse.length > 0) {
      setCatogorys(catoforyResponse);
      getContent();
    }
  };

  const handleSelectCatogory = (item, index) => {
    setSelectedCatogory({ ...item, index });
  };

  useFocusEffect(
    useCallback(() => {
      validateSubscription();
      fetchHomeDatas();
    }, []),
  );

  useEffect(() => {
    console.log(
      selectedCatogory?._id,
      'selectedCatogory?._idselectedCatogory?._id',
    );
    getContent(selectedCatogory?._id);
  }, [selectedCatogory]);

  return (
    <View
      // edges={['top', 'bottom']}
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <Header
        username={`Hi, ${
          JSON.parse(storage.getString('user-data'))?.email?.split('@')?.[0] ??
          'User name'
        }`}
      />
      <SearchBar onSearch={handleSearch} />
      <MeetingCard />
      <FlatList
        ListHeaderComponent={
          <>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={[{ name: 'All' }, ...catogorys]}
              renderItem={({ item, index }) => (
                <Pressable onPress={() => handleSelectCatogory(item, index)}>
                  <Text
                    style={[
                      styles.filterCard,
                      {
                        backgroundColor:
                          index === selectedCatogory?.index
                            ? colors.purple_bg
                            : colors.input_bg,
                      },
                    ]}
                  >
                    {item?.name}
                  </Text>
                </Pressable>
              )}
              keyExtractor={(_, index) => index.toString()}
              style={{ marginBottom: wp(6) }}
            />
          </>
        }
        data={filteredVideos.length > 0 ? filteredVideos : videos}
        renderItem={({ item }) => (
          <VideoCard item={item} onPress={handleVideoPress} />
        )}
        keyExtractor={(_, index) => index.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', gap: wp(6) }}
        contentContainerStyle={{
          paddingHorizontal: wp(6),
          paddingBottom: wp(20),
        }}
      />
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" />
        </View>
      )}

      <BottomSheetComponent
        ref={bottomSheetRef}
        isClosable={subscription ? false : true}
        snapPoints={['97%']}
        // onClosed={() => stePuseVideio(true)}
        handleSheetChanges={index =>
          index === -1 ? stePuseVideio(true) : stePuseVideio(false)
        }
      >
        {storage.getString('user-data') &&
        !JSON.parse(storage.getString('user-data'))?.isPlanActive ? (
          <Subscription />
        ) : (
          <VideoSheet
            play={puseVideio}
            onClose={handleVideoClosePress}
            item={selectedVideo}
          />
        )}
      </BottomSheetComponent>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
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

  // cards

  filterCardConatiner: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    paddingHorizontal: wp(6),
    marginBottom: wp(6),
  },
  filterCard: {
    color: colors.text_white,
    fontSize: wp(4),
    paddingVertical: wp(3),
    paddingHorizontal: wp(8),
    borderRadius: wp(20),
    marginRight: wp(4),
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
});

export default DashboardScreen;
