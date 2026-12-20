import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { InterestsData } from '../../../utils/interestsData';
import { InterestsTouchableComponent } from '../../atoms';

// 2-column interest grid (design: Pick interests), 18px gaps.
export const InterestsSelection = ({ onSelectionChange, header }) => {
  const [selected, setSelected] = useState([]);

  const toggle = title => {
    // Compute outside the state updater: telling the parent from inside it
    // updated another component mid-render and made taps feel sticky.
    const next = selected.includes(title) ? selected.filter(t => t !== title) : [...selected, title];
    setSelected(next);
    onSelectionChange && onSelectionChange(next);
  };

  return (
    <ScrollView contentContainerStyle={{ paddingTop: 6, paddingBottom: 140 }} showsVerticalScrollIndicator={false}>
      {header}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 18, paddingHorizontal: 24 }}>
        {InterestsData.map(item => (
          <InterestsTouchableComponent
            key={item.title}
            title={item.title}
            onPress={() => toggle(item.title)}
            isSelected={selected.includes(item.title)}
          />
        ))}
      </View>
    </ScrollView>
  );
};
