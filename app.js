// 大宮駅の座標（ダミー座標 - 実際の座標に置き換え可能）
const OMIYA_STATION = {
    lat: 35.9068,
    lng: 139.6235
};

// ダミーデータ：東口バス停
const EAST_STOPS = [
    {
        id: 'east-1',
        number: 1,
        name: '東口1番のりば',
        lat: OMIYA_STATION.lat + 0.0005,
        lng: OMIYA_STATION.lng + 0.001,
        type: 'bus-stop',
        destinations: ['さいたま新都心', '与野駅', '浦和駅', '大宮区役所'],
        nextDepartures: [
            { time: '10:05', route: 'さいたま新都心行き', company: '東武バス' },
            { time: '10:12', route: '与野駅行き', company: '国際興業' }
        ]
    },
    {
        id: 'east-2',
        number: 2,
        name: '東口2番のりば',
        lat: OMIYA_STATION.lat + 0.0003,
        lng: OMIYA_STATION.lng + 0.0012,
        type: 'bus-stop',
        destinations: ['大宮公園', '見沼区役所', '大宮花の丘'],
        nextDepartures: [
            { time: '10:08', route: '大宮公園行き', company: '東武バス' },
            { time: '10:15', route: '見沼区役所行き', company: '国際興業' }
        ]
    },
    {
        id: 'east-3',
        number: 3,
        name: '東口3番のりば',
        lat: OMIYA_STATION.lat + 0.0001,
        lng: OMIYA_STATION.lng + 0.001,
        type: 'bus-stop',
        destinations: ['春日部駅', '越谷駅', '草加駅'],
        nextDepartures: [
            { time: '10:10', route: '春日部駅行き', company: '東武バス' }
        ]
    },
    {
        id: 'east-4',
        number: 4,
        name: '東口4番のりば',
        lat: OMIYA_STATION.lat - 0.0001,
        lng: OMIYA_STATION.lng + 0.001,
        type: 'bus-stop',
        destinations: ['大宮工業団地', '岩槻駅', '蓮田駅'],
        nextDepartures: [
            { time: '10:07', route: '大宮工業団地行き', company: '国際興業' },
            { time: '10:14', route: '岩槻駅行き', company: '東武バス' }
        ]
    },
    {
        id: 'east-5',
        number: 5,
        name: '東口5番のりば',
        lat: OMIYA_STATION.lat + 0.0008,
        lng: OMIYA_STATION.lng + 0.0015,
        type: 'bus-stop',
        destinations: ['大宮駅東口', '高島屋', '大宮門街'],
        nextDepartures: [
            { time: '10:06', route: '高島屋行き', company: '東武バス' }
        ]
    },
    {
        id: 'east-6',
        number: 6,
        name: '東口6番のりば',
        lat: OMIYA_STATION.lat + 0.001,
        lng: OMIYA_STATION.lng + 0.0015,
        type: 'bus-stop',
        destinations: ['大宮中央通り', '大門町商店街', '大宮東口'],
        nextDepartures: [
            { time: '10:09', route: '大宮中央通り行き', company: '国際興業' }
        ]
    },
    {
        id: 'east-7',
        number: 7,
        name: '東口7番のりば',
        lat: OMIYA_STATION.lat + 0.0012,
        lng: OMIYA_STATION.lng + 0.0013,
        type: 'bus-stop',
        destinations: ['さいたま市役所', '浦和区役所', '北浦和駅'],
        nextDepartures: [
            { time: '10:11', route: 'さいたま市役所行き', company: '東武バス' }
        ]
    },
    {
        id: 'east-8',
        number: 8,
        name: '東口8番のりば',
        lat: OMIYA_STATION.lat + 0.0014,
        lng: OMIYA_STATION.lng + 0.0012,
        type: 'alight-only',
        destinations: ['降車専用'],
        nextDepartures: []
    },
    {
        id: 'east-9',
        number: 9,
        name: '東口9番のりば',
        lat: OMIYA_STATION.lat + 0.0016,
        lng: OMIYA_STATION.lng + 0.001,
        type: 'bus-stop',
        destinations: ['桶川駅', '上尾駅', '鴻巣駅'],
        nextDepartures: [
            { time: '10:13', route: '桶川駅行き', company: '東武バス' }
        ]
    }
];

// ダミーデータ：西口バス停
const WEST_STOPS = [
    {
        id: 'west-1',
        number: 1,
        name: '西口1番のりば',
        lat: OMIYA_STATION.lat - 0.0005,
        lng: OMIYA_STATION.lng - 0.001,
        type: 'bus-stop',
        destinations: ['さいたま新都心', '与野駅', '浦和駅'],
        nextDepartures: [
            { time: '10:05', route: 'さいたま新都心行き', company: '西武バス' },
            { time: '10:12', route: '与野駅行き', company: '国際興業' }
        ]
    },
    {
        id: 'west-2',
        number: 2,
        name: '西口2番のりば',
        lat: OMIYA_STATION.lat - 0.0003,
        lng: OMIYA_STATION.lng - 0.0012,
        type: 'bus-stop',
        destinations: ['大宮アルシェ', 'そごう', '大宮駅西口'],
        nextDepartures: [
            { time: '10:08', route: '大宮アルシェ行き', company: '西武バス' }
        ]
    },
    {
        id: 'west-3',
        number: 3,
        name: '西口3番のりば',
        lat: OMIYA_STATION.lat - 0.0001,
        lng: OMIYA_STATION.lng - 0.001,
        type: 'bus-stop',
        destinations: ['ソニックシティ', '鐘塚公園', '大宮駅西口'],
        nextDepartures: [
            { time: '10:10', route: 'ソニックシティ行き', company: '西武バス' }
        ]
    },
    {
        id: 'west-4',
        number: 4,
        name: '西口4番のりば',
        lat: OMIYA_STATION.lat + 0.0001,
        lng: OMIYA_STATION.lng - 0.001,
        type: 'bus-stop',
        destinations: ['大宮工業団地', '岩槻駅'],
        nextDepartures: [
            { time: '10:07', route: '大宮工業団地行き', company: '国際興業' }
        ]
    },
    {
        id: 'west-5',
        number: 5,
        name: '西口5番のりば',
        lat: OMIYA_STATION.lat - 0.0008,
        lng: OMIYA_STATION.lng - 0.0015,
        type: 'bus-stop',
        destinations: ['大宮公園', '見沼区役所'],
        nextDepartures: [
            { time: '10:06', route: '大宮公園行き', company: '西武バス' }
        ]
    },
    {
        id: 'west-6',
        number: 6,
        name: '西口6番のりば',
        lat: OMIYA_STATION.lat - 0.001,
        lng: OMIYA_STATION.lng - 0.0015,
        type: 'bus-stop',
        destinations: ['さいたま市役所', '浦和区役所'],
        nextDepartures: [
            { time: '10:09', route: 'さいたま市役所行き', company: '西武バス' }
        ]
    },
    {
        id: 'west-7',
        number: 7,
        name: '西口7番のりば',
        lat: OMIYA_STATION.lat - 0.0012,
        lng: OMIYA_STATION.lng - 0.0013,
        type: 'bus-stop',
        destinations: ['桶川駅', '上尾駅'],
        nextDepartures: [
            { time: '10:11', route: '桶川駅行き', company: '西武バス' }
        ]
    },
    {
        id: 'west-8',
        number: 8,
        name: '西口8番のりば',
        lat: OMIYA_STATION.lat - 0.0014,
        lng: OMIYA_STATION.lng - 0.0012,
        type: 'alight-only',
        destinations: ['降車専用'],
        nextDepartures: []
    },
    {
        id: 'west-9',
        number: 9,
        name: '西口9番のりば',
        lat: OMIYA_STATION.lat - 0.0016,
        lng: OMIYA_STATION.lng - 0.001,
        type: 'bus-stop',
        destinations: ['鴻巣駅', '行田駅'],
        nextDepartures: [
            { time: '10:13', route: '鴻巣駅行き', company: '西武バス' }
        ]
    },
    {
        id: 'west-10',
        number: 10,
        name: 'ソニックシティバス停',
        lat: OMIYA_STATION.lat - 0.002,
        lng: OMIYA_STATION.lng - 0.002,
        type: 'bus-stop',
        destinations: ['大宮駅西口', 'ソニックシティ'],
        nextDepartures: [
            { time: '10:15', route: '大宮駅西口行き', company: '西武バス' }
        ]
    },
    {
        id: 'west-11',
        number: 11,
        name: '高速バスのりば',
        lat: OMIYA_STATION.lat - 0.0018,
        lng: OMIYA_STATION.lng - 0.0015,
        type: 'highway',
        destinations: ['新宿駅', '東京駅', '羽田空港', '成田空港'],
        nextDepartures: [
            { time: '10:20', route: '新宿駅行き', company: '高速バス' },
            { time: '10:45', route: '羽田空港行き', company: '高速バス' }
        ]
    }
];

// グローバル変数
let map;
let currentTab = 'east';
let markers = [];
let selectedStop = null;

// マーカーの色を取得
function getMarkerColor(type) {
    switch(type) {
        case 'bus-stop':
            return '#2196F3';
        case 'alight-only':
            return '#FF9800';
        case 'highway':
            return '#9C27B0';
        default:
            return '#2196F3';
    }
}

// マーカーのクラス名を取得
function getMarkerClass(type) {
    switch(type) {
        case 'bus-stop':
            return 'marker-bus-stop';
        case 'alight-only':
            return 'marker-alight-only';
        case 'highway':
            return 'marker-highway';
        default:
            return 'marker-bus-stop';
    }
}

// カスタムマーカーを作成
function createCustomMarker(stop) {
    const color = getMarkerColor(stop.type);
    const className = getMarkerClass(stop.type);
    
    const div = document.createElement('div');
    div.className = `custom-marker ${className}`;
    div.textContent = stop.number;
    div.style.backgroundColor = color;
    
    return div;
}

// 地図を初期化
function initMap() {
    map = L.map('map').setView([OMIYA_STATION.lat, OMIYA_STATION.lng], 16);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);
    
    // 大宮駅の位置にマーカーを追加
    L.marker([OMIYA_STATION.lat, OMIYA_STATION.lng])
        .addTo(map)
        .bindPopup('大宮駅')
        .openPopup();
}

// バス停を地図に追加
function addStopsToMap(stops) {
    // 既存のマーカーを削除
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    
    stops.forEach(stop => {
        const icon = L.divIcon({
            html: createCustomMarker(stop).outerHTML,
            className: 'custom-div-icon',
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });
        
        const marker = L.marker([stop.lat, stop.lng], { icon })
            .addTo(map)
            .bindPopup(stop.name)
            .on('click', () => {
                showStopInfo(stop);
                // スマホ向け：地図を少し縮小して情報パネルが見えるように
                if (window.innerWidth <= 768) {
                    setTimeout(() => {
                        map.setView([stop.lat, stop.lng], 17);
                    }, 300);
                }
            });
        
        markers.push(marker);
    });
}

// バス停情報を表示
function showStopInfo(stop) {
    selectedStop = stop;
    const stopInfo = document.getElementById('stop-info');
    const routeList = document.getElementById('route-list');
    
    stopInfo.classList.remove('hidden');
    routeList.style.display = 'none';
    
    document.getElementById('stop-name').textContent = stop.name;
    document.getElementById('stop-location').textContent = 
        stop.type === 'alight-only' ? '降車専用バス停です' : `${stop.name}のバス停情報`;
    
    // 次の出発予定
    const nextDeparturesDiv = document.getElementById('next-departures');
    if (stop.nextDepartures && stop.nextDepartures.length > 0) {
        nextDeparturesDiv.innerHTML = stop.nextDepartures.map(dep => `
            <div class="departure-item">
                <div class="departure-time">${dep.time}</div>
                <div class="departure-route">${dep.route} (${dep.company})</div>
            </div>
        `).join('');
    } else {
        nextDeparturesDiv.innerHTML = '<p style="color: #999;">出発予定はありません</p>';
    }
    
    // 行き先一覧
    const destinationListDiv = document.getElementById('destination-list');
    destinationListDiv.innerHTML = stop.destinations.map(dest => `
        <div class="destination-item">${dest}</div>
    `).join('');
    
    // スマホ向け：情報パネルをスクロールして表示
    if (window.innerWidth <= 768) {
        setTimeout(() => {
            stopInfo.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }
}

// ルート一覧を表示
function showRouteList(stops, title) {
    const stopInfo = document.getElementById('stop-info');
    const routeList = document.getElementById('route-list');
    
    stopInfo.classList.add('hidden');
    routeList.style.display = 'block';
    
    document.getElementById('route-list-title').textContent = title;
    
    const routeListContent = document.getElementById('route-list-content');
    routeListContent.innerHTML = '';
    
    stops.forEach(stop => {
        const routeGroup = document.createElement('div');
        routeGroup.className = 'route-group';
        
        const title = document.createElement('div');
        title.className = 'route-group-title';
        title.textContent = `${stop.number}番のりば`;
        if (stop.type === 'alight-only') {
            title.textContent += ' (降車専用)';
        } else if (stop.type === 'highway') {
            title.textContent += ' (高速バス)';
        }
        routeGroup.appendChild(title);
        
        stop.destinations.forEach(dest => {
            const routeItem = document.createElement('div');
            routeItem.className = 'route-item';
            routeItem.textContent = dest;
            routeItem.onclick = () => {
                // 地図上で該当バス停をハイライト
                const marker = markers.find(m => {
                    const lat = m.getLatLng().lat;
                    const lng = m.getLatLng().lng;
                    return Math.abs(lat - stop.lat) < 0.0001 && Math.abs(lng - stop.lng) < 0.0001;
                });
                if (marker) {
                    map.setView([stop.lat, stop.lng], 17);
                    marker.openPopup();
                    showStopInfo(stop);
                }
            };
            routeGroup.appendChild(routeItem);
        });
        
        routeListContent.appendChild(routeGroup);
    });
}

// タブ切り替え
function switchTab(tab) {
    currentTab = tab;
    
    // タブボタンの状態を更新
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tab) {
            btn.classList.add('active');
        }
    });
    
    // バス停を表示
    const stops = tab === 'east' ? EAST_STOPS : WEST_STOPS;
    const title = tab === 'east' ? '東口出発系統' : '西口出発系統';
    
    addStopsToMap(stops);
    showRouteList(stops, title);
    
    // 地図のビューを調整
    if (stops.length > 0) {
        const bounds = L.latLngBounds(stops.map(s => [s.lat, s.lng]));
        // スマホ向け：パディングを調整
        const padding = window.innerWidth <= 768 ? [20, 20] : [50, 50];
        map.fitBounds(bounds, { padding });
    }
}

// スマホ向け：画面サイズ変更時の対応
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (map) {
            // 地図のサイズを再計算
            map.invalidateSize();
            // 現在のタブを再表示
            const stops = currentTab === 'east' ? EAST_STOPS : WEST_STOPS;
            if (stops.length > 0) {
                const bounds = L.latLngBounds(stops.map(s => [s.lat, s.lng]));
                const padding = window.innerWidth <= 768 ? [20, 20] : [50, 50];
                map.fitBounds(bounds, { padding });
            }
        }
    }, 250);
});

// イベントリスナー
document.addEventListener('DOMContentLoaded', () => {
    initMap();
    
    // タブボタン（クリックとタッチの両方に対応）
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab(btn.dataset.tab);
        });
        btn.addEventListener('touchend', (e) => {
            e.preventDefault();
            switchTab(btn.dataset.tab);
        });
    });
    
    // 閉じるボタン
    const closeBtn = document.getElementById('close-info');
    closeBtn.addEventListener('click', () => {
        document.getElementById('stop-info').classList.add('hidden');
        document.getElementById('route-list').style.display = 'block';
    });
    closeBtn.addEventListener('touchend', (e) => {
        e.preventDefault();
        document.getElementById('stop-info').classList.add('hidden');
        document.getElementById('route-list').style.display = 'block';
    });
    
    // 初期表示（東口）
    switchTab('east');
});

// リアルタイム更新（ダミー）
// 実際の実装では、APIから最新の出発情報を取得
setInterval(() => {
    // ここで実際のAPIを呼び出す
    // 現在はダミーデータなので更新なし
}, 30000); // 30秒ごとに更新
