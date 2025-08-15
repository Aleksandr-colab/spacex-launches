
import { Card, Text, Image, Button } from '@mantine/core';
import type { Launch } from '../types/spacex';
import classes from './LaunchCard.module.css';

interface LaunchCardProps {
  launch: Launch;
  onSelect: (launch: Launch) => void;
}

export const LaunchCard = ({ launch, onSelect }: LaunchCardProps) => {
  return (
    <Card shadow="sm" padding="md" radius="md" withBorder>
      <Card.Section>
        <Image
          src={launch.links.mission_patch_small || 'https://via.placeholder.com/150'}
          alt="Patch"
          className={classes.image}
        />
      </Card.Section>

      <Text fw={700} mt="md">
        {launch.mission_name}
      </Text>
      <Text c="dimmed" size="sm">
        {launch.rocket.rocket_name}
      </Text>

      <Button
        variant="light"
        color="blue"
        fullWidth
        mt="md"
        onClick={() => onSelect(launch)}
      >
        See more
      </Button>
    </Card>
  );
};