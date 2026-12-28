import React, { useEffect, useState } from 'react';
import { Drawer, Layout } from 'antd';
import { useLocation } from 'react-router-dom';

import NavSider from './NavSider';
import AppHeader from './AppHeader';

import styles from './MainLayout.module.scss';
import { brandName } from '@constants';
import { defineMessages } from 'react-intl';
import useTranslate from '@hooks/useTranslate';
import useIsMobile from '@hooks/useIsMobile';

const { Content, Footer } = Layout;

const SIDEBAR_WIDTH_EXPAND = 320;
const DRAWER_WIDTH = 'min(320px, 85vw)';

const message = defineMessages({
    copyRight: ' <strong>{brandName} </strong>- © Copyright {year}. All Rights Reserved.',
});

const MainLayout = ({ children }) => {
    const [collapsed, setCollapsed] = useState(false);
    const translate = useTranslate();
    const toggleCollapsed = () => setCollapsed((prev) => !prev);
    const isMobile = useIsMobile();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const toggleDrawer = () => setDrawerOpen((prev) => !prev);
    const location = useLocation();

    // close the menu drawer after every navigation
    useEffect(() => setDrawerOpen(false), [location.key]);

    // tapping the already selected item does not navigate, so close the drawer on the tap itself too
    const onDrawerClick = (event) => event.target.closest('.ant-menu-item') && setDrawerOpen(false);

    return (
        <Layout hasSider>
            {isMobile ? (
                <Drawer
                    rootClassName="cms-nav-drawer"
                    placement="left"
                    width={DRAWER_WIDTH}
                    open={drawerOpen}
                    onClose={toggleDrawer}
                    closable={false}
                    onClick={onDrawerClick}
                >
                    <NavSider collapsed={false} onCollapse={toggleDrawer} width="100%" />
                </Drawer>
            ) : (
                <NavSider collapsed={collapsed} onCollapse={toggleCollapsed} width={SIDEBAR_WIDTH_EXPAND} />
            )}
            <Layout>
                <AppHeader
                    collapsed={isMobile ? !drawerOpen : collapsed}
                    onCollapse={isMobile ? toggleDrawer : toggleCollapsed}
                />
                <Content id='app-content' className={styles.appContent}>
                    <div className={styles.wrapper}>{children}</div>
                    <Footer className={styles.appFooter}>
                        {translate.formatMessage(message.copyRight, {
                            strong: (chunk) => <strong>{chunk}</strong>,
                            brandName,
                            year: new Date().getFullYear(),
                        })}
                    </Footer>
                </Content>
            </Layout>
        </Layout>
    );
};

export default MainLayout;
