'use client';

// Icons
import DarkModeIcon from '@esmalley/react-material-icons/ModeNight';
import LightModeIcon from '@esmalley/react-material-icons/LightMode';
import { Code as GitHubIcon } from '@esmalley/react-material-icons/Code';
import OpenInNewIcon from '@esmalley/react-material-icons/OpenInNew';
import SearchIcon from '@esmalley/react-material-icons/Search';
import ArrowBackIcon from '@esmalley/react-material-icons/ArrowBack';

import { useState } from 'react';

import sratingLogo from '../public/favicon-32x32.png';


import { Objector } from '@esmalley/ts-utils';
import { AppBar, Button, IconButton, Tooltip, Typography, useTheme, useWindowDimensions } from '@esmalley/react-material-ui';
import { set_theme_mode } from '../app/contents';
import Search from './Search';

const getLogoColorPrimary = (): string => {
  const theme = useTheme();

  return theme.mode === 'light' ? theme.warning.light : '#FDD835';
};

const getLogoColorSecondary = (): string => {
  const theme = useTheme();

  return theme.mode === 'light' ? '#482ab9' : '#2ab92a';
};


export const headerBarHeight = 64;

const Header = () => {
  const theme = useTheme();

  const { width } = useWindowDimensions();
  const [fullSearch, setFullSearch] = useState(false);

  const logoPrimaryColor = getLogoColorPrimary();
  const logoSecondaryColor = getLogoColorSecondary();


  const logoStyle: React.CSSProperties = {
    // 'fontFamily': 'Consolas',
    // 'fontFamily': 'Courier New',
    fontWeight: 600,
    fontSize: '20px',
    fontStyle: 'italic',
    verticalAlign: 'middle',
    cursor: 'pointer',
  };

  const shrinkName = width <= 425;

  // the brand color, in place of the fill AppBar takes on scroll
  const barStyle: React.CSSProperties = {
    backgroundColor: theme.header.main,
    color: '#fff',
    padding: '0px 16px',
  };

  const iconStyle = {
    fontSize: 20,
    color: (theme.mode === 'dark' ? theme.info.main : '#fff'),
  };


  // Narrow screens trade the whole toolbar for a full-width search box.
  const compactSearch = width < 625;

  if (compactSearch && fullSearch) {
    return (
      <AppBar
        position = 'fixed'
        style = {barStyle}
        leading = {<IconButton aria-label = 'Close search' style = {{ color: '#fff' }} value = 'back' icon = {<ArrowBackIcon style = {{ fontSize: 24 }} />} onClick = {() => setFullSearch(false)} />}
      >
        <Search focus onNavigate = {() => setFullSearch(false)} />
      </AppBar>
    );
  }

  const leading = (
    <>
      <Typography type = 'a' href='/' style = {{ '&:hover': { textDecoration: 'none' } }}>
        <div style = {Objector.extender({ display: 'flex', marginRight: 5, alignItems: 'center' }, logoStyle)}>
          {width > 425 ? <img src={sratingLogo.src} alt = '' width = '20' height = '20' style = {{ marginRight: 5 }} /> : ''}
          <><span style = {{ color: (theme.mode === 'dark' ? logoPrimaryColor : '#fff') }}>S</span><span style = {{ color: (theme.mode === 'dark' ? logoSecondaryColor : '#31ff00') }}>R{shrinkName ? '' : 'ATING'} UX</span></>
        </div>
      </Typography>
      <Tooltip text={'srating.io'}>
        <IconButton
          aria-label = 'srating.io'
          style = {iconStyle}
          value = {'srating.io'}
          icon = {<OpenInNewIcon />}
          onClick={() => window.open('https://srating.io', '_blank')}
        />
      </Tooltip>
    </>
  );

  const modeLabel = theme.mode === 'dark' ? 'Light mode' : 'Dark mode';

  const actions = (
    <>
      {
        compactSearch ?
          <IconButton aria-label = 'Search' style = {iconStyle} value = 'search' icon = {<SearchIcon />} onClick = {() => setFullSearch(true)} /> :
          <div style = {{ width: 280, marginRight: 5 }}><Search /></div>
      }
      <Tooltip text={modeLabel}>
        <IconButton
          aria-label = {modeLabel}
          style = {iconStyle}
          value = {theme.mode}
          icon = {(theme.mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />)}
          onClick={() => set_theme_mode((theme.mode === 'light' ? 'dark' : 'light'))}
        />
      </Tooltip>
      <Tooltip text='Github'>
        <Button
          ink
          type = 'select'
          value = 'git'
          title = {process.env.VERSION || 'Github'}
          endIcon = {<GitHubIcon style = {{ fontSize: iconStyle.fontSize }} />}
          buttonStyle = {{ color: iconStyle.color, padding: '0px 6px' }}
          onClick={() => window.open('https://github.com/srating-io/react-material-ui', '_blank')}
        />
      </Tooltip>
    </>
  );

  return <AppBar position = 'fixed' style = {barStyle} leading = {leading} actions = {actions} />;
};

export default Header;
