import React from 'react';
import { KZButton } from '../../kz';

/**
 * Legacy API kept so every existing screen picks up the new design automatically.
 * btnPropStyle / btnInside sizes are still honoured for width; colours come from the theme.
 * variant: 'primary' | 'sun' | 'mint' | 'oops' | 'purple' | 'ghost'
 */
export const TouchableButton = ({ onPress, title, btnPropStyle, btnInside, variant = 'primary', icon, loading, disabled }) => {
  const width = (btnPropStyle && btnPropStyle.width) || (btnInside && btnInside.width);
  return (
    <KZButton
      title={title}
      onPress={onPress}
      variant={variant}
      icon={icon}
      loading={loading}
      disabled={disabled}
      style={[{ alignSelf: 'center', width: width || '90%' }]}
    />
  );
};
