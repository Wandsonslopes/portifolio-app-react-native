import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import SkillsStar from '../SkillsStars';
import { ISkillsCategory } from '@/types/SkillTypes';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const SkillsCategory = ({ title, skills }: ISkillsCategory) => {
  const [open, setOpen] = useState(false);

  const toggleAccordion = () => {
    LayoutAnimation.configureNext(
      LayoutAnimation.Presets.easeInEaseOut
    );
    setOpen(!open);
  };

  return (
    <View style={styles.section}>
      <TouchableOpacity
        onPress={toggleAccordion}
        style={styles.header}
        activeOpacity={0.7}
      >
        <Text style={styles.sectionTitle}>
          {title} {open ? '▲' : '▼'}
        </Text>
      </TouchableOpacity>

      <Animated.View
        style={[
          styles.content,
          {
            overflow: 'hidden',
            opacity: open ? 1 : 0,
          },
        ]}
      >
        {open && (
          <View style={styles.skillsContainer}>
            {skills.map((skill, i) => (
              <SkillsStar
                key={i}
                label={skill.label}
                level={skill.level}
              />
            ))}
          </View>
        )}
      </Animated.View>
    </View>
  );
};

export default SkillsCategory;

const styles = StyleSheet.create({
  section: {
    width: '100%',
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  header: {
    width: '100%',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#14B8A6',
    width: '100%',
  },
  content: {
    width: '100%',
    alignSelf: 'stretch',
  },
  skillsContainer: {
    marginTop: 8,
    width: '100%',
  },
});
