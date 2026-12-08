import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'EUP',
      items: ['eup/custom-eup-config']
    },
    {
      type: 'category',
      label: 'Maps',
      items: ['maps/police-custody', 'maps/police-training', 'maps/ambulance-station', 'maps/fire-station', 'maps/canonbury-estate']
    },
    {
      type: 'category',
      label: 'Scripts',
      items: [
        {
          type: 'category',
          label: 'Police',
          items: ['scripts/bodycam-script', 'scripts/dog-script', 'scripts/idr-script', 'scripts/police-shields', 'scripts/roadside-procedures']
        },
        {
          type: 'category',
          label: 'Fire',
          items: ['scripts/fire-alarms', 'scripts/fire-boots', 'scripts/turnout-system']
        },
        {
          type: 'category',
          label: 'General',
          items: ['scripts/outfit-menu', 'scripts/rescue-props', 'scripts/vehicle-spawner']
        }
      ]
    }
  ],
};

export default sidebars;
