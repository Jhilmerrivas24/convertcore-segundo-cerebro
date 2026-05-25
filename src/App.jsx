import React from 'react';
import { useApp } from './AppContext.jsx';
import { ScreenOnboarding } from '../screens/screen-onboarding.jsx';
import { ScreenHome }       from '../screens/screen-home.jsx';
import { ScreenCerebro }    from '../screens/screen-cerebro.jsx';
import { ScreenContenido }  from '../screens/screen-contenido.jsx';
import { ScreenSops }       from '../screens/screen-sops.jsx';
import { ScreenRomi }       from '../screens/screen-romi.jsx';
import { ScreenCampanas }   from '../screens/screen-campanas.jsx';
import { ScreenInbox }      from '../screens/screen-inbox.jsx';
import { ScreenMake }       from '../screens/screen-make.jsx';
import { ScreenCrm }        from '../screens/screen-crm.jsx';

const SCREENS = {
  onboarding: ScreenOnboarding,
  home:       ScreenHome,
  cerebro:    ScreenCerebro,
  contenido:  ScreenContenido,
  sops:       ScreenSops,
  romi:       ScreenRomi,
  campanas:   ScreenCampanas,
  inbox:      ScreenInbox,
  make:       ScreenMake,
  crm:        ScreenCrm,
};

export default function App() {
  const { currentScreen, setCurrentScreen } = useApp();
  const Screen = SCREENS[currentScreen] ?? ScreenHome;
  return <Screen onNav={setCurrentScreen} />;
}
