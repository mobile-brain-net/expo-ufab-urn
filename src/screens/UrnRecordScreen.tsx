import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import { renderUrnRecordPage, useUrnShelf } from '../urn';
import { urnInk } from '../theme/urnInk';

export function UrnRecordScreen() {
  const { plants, rows } = useUrnShelf();
  const html = renderUrnRecordPage({ plants, rows });

  return (
    <WebView
      source={{ html }}
      originWhitelist={['about:blank']}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: urnInk.field,
  },
});
