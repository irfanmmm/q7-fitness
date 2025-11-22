import { StyleSheet } from 'react-native';
import React, { useMemo } from 'react';
import BottomSheet from '@gorhom/bottom-sheet';
import { colors } from '../utils/colors';

type Props = {
  children?: React.ReactNode;
  snapPoints?: (string | number)[];
  handleSheetChanges?: (index: number) => void;
  isClosable?: boolean;
};

const BottomSheetComponent = React.forwardRef<BottomSheet, Props>(
  (
    {
      children,
      snapPoints = ['25%', '50%'],
      handleSheetChanges,
      isClosable = true,
    },
    ref,
  ) => {
    return (
      <BottomSheet
        ref={ref}
        index={-1}
        detached
        enableDynamicSizing={false}
        snapPoints={snapPoints}
        enablePanDownToClose={isClosable}
        enableContentPanningGesture={true}
        onChange={handleSheetChanges}
        handleStyle={{
          backgroundColor: colors.bg,
        }}
        handleIndicatorStyle={{
          backgroundColor: colors.text_white,
        }}
      >
      {children}
      </BottomSheet>
    );
  },
);

export default BottomSheetComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1, // ✅ use flex:1 instead of height: '100%'
  },
});
