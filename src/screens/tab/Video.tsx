import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import VideoSheet from '../VideoSheet';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { useAxios } from '../../hooks/useAxios';

const Video = () => {
  const { params } = useRoute();
  const [data, setData] = useState(null);
  const { fetchData } = useAxios();

  useFocusEffect(
    useCallback(() => {
      if (params?.item) {
        setData(params?.item);
        return;
      }

      fetchData({ url: 'contents' }).then(res => {
        if (res?.contents?.length > 0) {
          const randomIndex = Math.floor(Math.random() * res.contents.length);

          const randomItem = res.contents[randomIndex];
          console.log(randomItem, 'randomItemrandomItemrandomItem');
          setData(randomItem);
        }
      });
    }, [params?.item]),
  );

   
  return  <VideoSheet play={true} onClose={() => {}} item={data} />
  // ) : (
  //   <ActivityIndicator />
  // );
};

export default Video;

const styles = StyleSheet.create({});
