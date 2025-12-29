import React, { useState } from 'react';
import { useFlag, useFlagsStatus } from '@unleash/proxy-client-react';

export default function App() {
    const darkMode = useFlag('dark-mode');
    const newUI = useFlag('new-ui');
    const betaFeatures = useFlag('beta-features');
    const premiumFeature = useFlag('premium-feature');

    const { flagsReady, flagsError } = useFlagsStatus();
    const [activeTab, setActiveTab] = useState('overview');


    // const handleRefresh = () => {
    //     window.location.reload();
    // };

    if (!flagsReady) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto mb-4"></div>
                    <p className="text-xl font-semibold text-gray-700">Loading feature flags...</p>
                </div>
            </div>
        );
    }

    if (flagsError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50">
                <div className="bg-white p-8 rounded-lg shadow-xl max-w-md">
                    <div className="text-red-600 text-5xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Connection Error</h2>
                    <p className="text-gray-600 mb-4">Failed to load feature flags: {flagsError.message}</p>
                    {/*<button*/}
                    {/*    onClick={handleRefresh}*/}
                    {/*    className="w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"*/}
                    {/*>*/}
                    {/*    Retry Connection*/}
                    {/*</button>*/}
                </div>
            </div>
        );
    }

    const bgClass = darkMode
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white'
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-900';

    const cardClass = darkMode
        ? 'bg-gray-800 border-gray-700'
        : 'bg-white border-gray-200';

    return (
        <div className={`min-h-screen ${bgClass} transition-all duration-500`}>

            <header className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b shadow-sm`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="text-4xl"></div>
                            <div>
                                <h1 className="text-3xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Unleash Feature Flags
                                </h1>
                                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    Real-time feature management demo
                                </p>
                            </div>
                        </div>
                        {/*<button*/}
                        {/*    onClick={handleRefresh}*/}
                        {/*    className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-md"*/}
                        {/*>*/}
                        {/*    <span>🔄</span>*/}
                        {/*    <span>Refresh</span>*/}
                        {/*</button>*/}
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                <div className={`${cardClass} rounded-xl shadow-lg mb-8 border`}>
                    <div className="flex border-b border-gray-700">
                        {['overview', 'features', 'Feature Status'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 px-6 py-4 font-semibold transition ${
                                    activeTab === tab
                                        ? 'bg-indigo-600 text-white'
                                        : darkMode
                                            ? 'text-gray-300 hover:bg-gray-700'
                                            : 'text-gray-600 hover:bg-gray-50'
                                }`}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {activeTab === 'overview' && (
                    <div
                        className={`grid gap-6 mb-8 ${
                            newUI
                                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' // modern grid with more columns on large screens
                                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2'               // basic fallback
                        }`}
                    >

                        {/*{*/}
                        {/*    newUI ? <div className={`${cardClass} rounded-xl p-6 shadow-lg border transform hover:scale-105 transition duration-300`}>:  <div className={`${cardClass} rounded-xl p-6 shadow-lg border transform hover:scale-105 transition duration-300`}>*/}
                        {/*}*/}
                        <div className={`${cardClass} rounded-xl p-6 shadow-lg border transform hover:scale-105 transition duration-300`}>

                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <span className="text-4xl">{darkMode ? '🌙' : '☀️'}</span>
                                    <h3 className="text-xl font-bold">Dark Mode</h3>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                    darkMode ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-700'
                                }`}>
                  {darkMode ? 'ON' : 'OFF'}
                </span>
                            </div>
                            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                                {darkMode ? 'Enjoying the dark theme! Easy on the eyes.' : 'Switch to dark mode for comfortable viewing.'}
                            </p>
                        </div>


                        <div className={`${cardClass} rounded-xl p-6 shadow-lg border transform hover:scale-105 transition duration-300`}>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <span className="text-4xl">🎨</span>
                                    <h3 className="text-xl font-bold">New UI Design</h3>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                    newUI ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-700'
                                }`}>
                  {newUI ? 'ACTIVE' : 'INACTIVE'}
                </span>
                            </div>
                            {newUI ? (
                                <div>
                                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                                        Experience our modern redesign!
                                    </p>
                                    <ul className="space-y-2">
                                        <li className="flex items-center space-x-2">
                                            <span className="text-green-500">✓</span>
                                            <span className="text-sm">Modern card-based layout</span>
                                        </li>
                                        <li className="flex items-center space-x-2">
                                            <span className="text-green-500">✓</span>
                                            <span className="text-sm">Smooth animations</span>
                                        </li>
                                        <li className="flex items-center space-x-2">
                                            <span className="text-green-500">✓</span>
                                            <span className="text-sm">Enhanced accessibility</span>
                                        </li>
                                    </ul>
                                </div>
                            ) : (
                                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    Enable this flag to see our redesigned interface with improved UX.
                                </p>
                            )}
                        </div>

                        <div className={`${cardClass} rounded-xl p-6 shadow-lg border transform hover:scale-105 transition duration-300`}>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <span className="text-4xl">🚀</span>
                                    <h3 className="text-xl font-bold">Beta Features</h3>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                    betaFeatures ? 'bg-purple-500 text-white' : 'bg-gray-300 text-gray-700'
                                }`}>
                  {betaFeatures ? 'BETA' : 'LOCKED'}
                </span>
                            </div>
                            {betaFeatures ? (
                                <div className="space-y-3">
                                    <div className={`p-3 rounded-lg ${darkMode ? 'bg-purple-900 bg-opacity-30' : 'bg-purple-50'}`}>
                                        <p className="font-semibold text-purple-600">🤖 AI Assistant</p>
                                        <p className="text-xs mt-1">Smart suggestions powered by ML</p>
                                    </div>
                                    <div className={`p-3 rounded-lg ${darkMode ? 'bg-blue-900 bg-opacity-30' : 'bg-blue-50'}`}>
                                        <p className="font-semibold text-blue-600">📊 Advanced Analytics</p>
                                        <p className="text-xs mt-1">Deep insights and predictions</p>
                                    </div>
                                    <div className={`p-3 rounded-lg ${darkMode ? 'bg-green-900 bg-opacity-30' : 'bg-green-50'}`}>
                                        <p className="font-semibold text-green-600">👥 Real-time Collaboration</p>
                                        <p className="text-xs mt-1">Work together seamlessly</p>
                                    </div>
                                </div>
                            ) : (
                                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    Unlock experimental features to test cutting-edge functionality.
                                </p>
                            )}
                        </div>


                        <div className={`${cardClass} rounded-xl p-6 shadow-lg border transform hover:scale-105 transition duration-300`}>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <span className="text-4xl">💎</span>
                                    <h3 className="text-xl font-bold">Premium Access</h3>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                    premiumFeature ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-gray-700'
                                }`}>
                  {premiumFeature ? 'PRO' : 'FREE'}
                </span>
                            </div>
                            {premiumFeature ? (
                                <div>
                                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                                        Premium features unlocked! 🎉
                                    </p>
                                    <div className={`p-4 rounded-lg ${darkMode ? 'bg-linear-to-r from-yellow-900 to-orange-900 bg-opacity-30' : 'bg-linear-to-r from-yellow-50 to-orange-50'}`}>
                                        <p className="font-semibold mb-2">Exclusive Benefits:</p>
                                        <ul className="text-sm space-y-1">
                                            <li>• Unlimited exports</li>
                                            <li>• Priority support</li>
                                            <li>• Advanced customization</li>
                                        </ul>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                                        Upgrade to unlock premium features and exclusive benefits.
                                    </p>

                                    {
                                        newUI?(
                                            <button className="w-full bg-linear-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-lg hover:from-yellow-600 hover:to-orange-600 transition">
                                                Upgrade Now
                                            </button>
                                        ):
                                            <button className="bg-blue-500 text-white px-4 py-2 rounded">
                                                Upgrade Now
                                            </button>
                                    }


                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'features' && betaFeatures && (
                    <div className={`${cardClass} rounded-xl p-8 shadow-lg border`}>
                        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-3">
                            <span>🚀</span>
                            <span>Beta Features Showcase</span>
                        </h2>

                        <div className="space-y-6">
                            <div className={`p-6 rounded-xl ${darkMode ? 'bg-purple-900 bg-opacity-20 border border-purple-700' : 'bg-purple-50 border border-purple-200'}`}>
                                <h3 className="text-xl font-bold mb-3 text-purple-600">🤖 AI-Powered Assistant</h3>
                                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
                                    Get intelligent suggestions and automated insights based on your usage patterns.
                                </p>
                                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                                    <p className="text-sm font-mono mb-2">💡 Suggestion: Based on your activity, you might want to check the analytics dashboard.</p>
                                    <button className="mt-2 text-purple-600 text-sm font-semibold hover:underline">
                                        View Recommendations →
                                    </button>
                                </div>
                            </div>

                            <div className={`p-6 rounded-xl ${darkMode ? 'bg-blue-900 bg-opacity-20 border border-blue-700' : 'bg-blue-50 border border-blue-200'}`}>
                                <h3 className="text-xl font-bold mb-3 text-blue-600">📊 Advanced Analytics Dashboard</h3>
                                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
                                    Deep dive into metrics with predictive analytics and custom reports.
                                </p>
                                <div className="grid grid-cols-3 gap-4">
                                    {[
                                        { label: 'Active Users', value: '1,234', trend: '+12%' },
                                        { label: 'Conversion', value: '23.4%', trend: '+5%' },
                                        { label: 'Revenue', value: '$45.2K', trend: '+18%' }
                                    ].map((stat, i) => (
                                        <div key={i} className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                                            <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                                            <p className="text-2xl font-bold">{stat.value}</p>
                                            <p className="text-xs text-green-500 mt-1">{stat.trend}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className={`p-6 rounded-xl ${darkMode ? 'bg-green-900 bg-opacity-20 border border-green-700' : 'bg-green-50 border border-green-200'}`}>
                                <h3 className="text-xl font-bold mb-3 text-green-600">👥 Real-time Collaboration</h3>
                                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
                                    Work together with your team in real-time with live cursors and instant updates.
                                </p>
                                <div className="flex items-center space-x-3">
                                    <div className="flex -space-x-2">
                                        {['👨', '👩', '🧑'].map((emoji, i) => (
                                            <div key={i} className="w-10 h-10 rounded-full bg-linear-to-br from-green-400 to-blue-500 flex items-center justify-center border-2 border-white">
                                                <span>{emoji}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="text-sm">
                                        <span className="font-semibold">3 team members</span> are online
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'Feature Status' && (
                    <div className={`${cardClass} rounded-xl p-8 shadow-lg border`}>
                        <h2 className="text-2xl font-bold mb-6">📈 Feature Flags Status</h2>
                        <div className="space-y-4">
                            {[
                                { name: 'dark-mode', value: darkMode, color: 'blue' },
                                { name: 'new-ui', value: newUI, color: 'purple' },
                                { name: 'beta-features', value: betaFeatures, color: 'green' },
                                { name: 'premium-feature', value: premiumFeature, color: 'yellow' }
                            ].map(flag => (
                                <div key={flag.name} className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-mono text-sm">{flag.name}</p>
                                            <p className="text-xs text-gray-500 mt-1">Last updated: just now</p>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <div className={`w-3 h-3 rounded-full ${flag.value ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                                flag.value ? 'bg-green-500 text-white' : 'bg-gray-400 text-gray-800'
                                            }`}>
                        {flag.value ? 'ENABLED' : 'DISABLED'}
                      </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}