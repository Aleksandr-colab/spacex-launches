
import { createPortal } from 'react-dom';
import type { Launch } from '../types/spacex';
import { useClickOutside } from '@mantine/hooks';
import { X } from 'tabler-icons-react';
import { Text, Image, Button } from '@mantine/core';
import classes from './Modal.module.css';

interface ModalProps {
  launch: Launch;
  onClose: () => void;
}

export const Modal = ({ launch, onClose }: ModalProps) => {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null;

  const ref = useClickOutside(onClose);

  const content = (
    <div className={classes.overlay}>
      <div ref={ref} className={classes.modal}>
        <Button
          variant="subtle"
          color="gray"
          size="xs"
          className={classes.closeButton}
          onClick={onClose}
        >
          <X size={16} />
        </Button>

        <Image
          src={launch.links?.mission_patch || 'https://via.placeholder.com/200'}
          alt="Mission Patch"
          mx="auto"
          mb="md"
          width={200}
          style={{ objectFit: 'cover' }}
        />

        <Text size="md">
          Mission name: <Text component="span" c="dimmed">{launch.mission_name}</Text>
        </Text>

        <Text size="md">
          Rocket name: <Text component="span" c="dimmed">{launch.rocket?.rocket_name || 'Unknown'}</Text>
        </Text>

        <Text size="sm" style={{ whiteSpace: 'pre-line', marginTop: '12px' }}>
          Details: <Text component="span" c="dimmed">{launch.details || 'No details available.'}</Text>
        </Text>
      </div>
    </div>
  );

  return createPortal(content, modalRoot);
};