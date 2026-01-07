// in src/MyLayout.js
import * as React from 'react';
import { Layout } from 'react-admin';
import MyAppBar from './MyAppBar';

const MyLayout = (props) => <Layout style={{ marginTop: 30 }} {...props} appBar={MyAppBar} />;

export default MyLayout;