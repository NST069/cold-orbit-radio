import { SimplePool } from 'nostr-tools/pool';
import * as nip19 from 'nostr-tools/nip19';
import type { Event } from 'nostr-tools';

const pool = new SimplePool({
  enableReconnect: true,
});

const npub = process.env.REACT_APP_NOSTR_NPUB?.trim();
const relayConfig = process.env.REACT_APP_NOSTR_RELAYS;

function getPublicKey(): string {
  if (!npub) {
    throw new Error('REACT_APP_NOSTR_NPUB is not configured');
  }

  const decoded = nip19.decode(npub);

  if (decoded.type !== 'npub') {
    throw new Error('Invalid Nostr public key: expected npub');
  }

  return decoded.data;
}

function getRelays(): string[] {
  if (!relayConfig) {
    throw new Error('REACT_APP_NOSTR_RELAYS is not configured');
  }

  return relayConfig
    .split(',')
    .map((relay) => relay.trim())
    .filter((relay) => relay.startsWith('wss://') || relay.startsWith('ws://'));
}

interface SubscriptionCallbacks {
  onEvent: (event: Event) => void;
  onEose: () => void;
  onClose: () => void;
}

export function subscribeToDjPosts({
  onEvent,
  onEose,
  onClose,
}: SubscriptionCallbacks): () => void {
  const pubkey = getPublicKey();
  const relays = getRelays();

  if (relays.length === 0) {
    throw new Error('No valid Nostr relays configured');
  }

  const subscription = pool.subscribeMany(
    relays,
    {
      authors: [pubkey],
      kinds: [1],
      limit: 10,
    },
    {
      onevent: onEvent,
      oneose: onEose,
      onclose: onClose,
    }
  );

  return () => subscription.close();
}
