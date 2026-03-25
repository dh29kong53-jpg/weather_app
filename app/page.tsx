"use client";

import { useEffect, useMemo, useState } from "react";

type WeatherData = {
  temperature: number;
  weatherCode: number;
};

type OutfitRecommendation = {
  range: string;
  outfit: string;
  note: string;
};

function HangerIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 3C8.65685 3 10 4.34315 10 6C10 7.65685 8.65685 9 7 9C5.34315 9 4 7.65685 4 6C4 4.34315 5.34315 3 7 3Z"
        fill="currentColor"
      />
      <path
        d="M9.5 9.5V10.6C9.5 11.1494 9.723 11.6767 10.1197 12.0734L13.3008 15.2545C13.7611 15.7148 14 16.3353 14 16.981V19C14 20.1046 14.8954 21 16 21C17.1046 21 18 20.1046 18 19V16.8C18 16.2793 18.2016 15.7788 18.5612 15.3884L19.1 14.8C19.7364 14.111 19.7052 13.0455 19.0285 12.3719L13.6 6.973C13.2136 6.58979 12.6946 6.375 12.1545 6.375H10.8C10.3591 6.375 10 6.7341 10 7.175V7.175C10 7.6159 10.3591 7.975 10.8 7.975H12.1545C12.3345 7.975 12.5079 8.04937 12.6353 8.17503L16.9 12.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 22s7-5.1 7-12a7 7 0 1 0-14 0c0 6.9 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path
        d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function CoordinateIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 7h16M7 4v16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M9 10.5 12 8l3 2.5v3L12 16l-3-2.5v-3Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path
        d="M9 10.5 12 8l3 2.5v3L12 16l-3-2.5v-3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NotebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 0-2 2V5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 7h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M9 11h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M9 15h4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

type QuickCity = {
  name: string;
  latitude: number;
  longitude: number;
};

type IpLocationResponse = {
  latitude?: number;
  longitude?: number;
};

const weatherLabelByCode: Record<number, string> = {
  0: "맑음",
  1: "대체로 맑음",
  2: "부분적으로 흐림",
  3: "흐림",
  45: "안개",
  48: "서리 안개",
  51: "약한 이슬비",
  53: "이슬비",
  55: "강한 이슬비",
  61: "약한 비",
  63: "비",
  65: "강한 비",
  71: "약한 눈",
  73: "눈",
  75: "강한 눈",
  80: "소나기",
  81: "강한 소나기",
  82: "매우 강한 소나기",
  95: "천둥번개",
};

const quickCities: QuickCity[] = [
  { name: "서울", latitude: 37.5665, longitude: 126.978 },
  { name: "부산", latitude: 35.1796, longitude: 129.0756 },
  { name: "대구", latitude: 35.8714, longitude: 128.6014 },
  { name: "인천", latitude: 37.4563, longitude: 126.7052 },
  { name: "광주", latitude: 35.1595, longitude: 126.8526 },
  { name: "대전", latitude: 36.3504, longitude: 127.3845 },
  { name: "울산", latitude: 35.5384, longitude: 129.3114 },
  { name: "제주", latitude: 33.4996, longitude: 126.5312 },
];

function getOutfitByTemperature(temp: number): OutfitRecommendation {
  if (temp >= 28) {
    return {
      range: "28도 이상",
      outfit: "민소매/반팔 + 얇은 하의",
      note: "자외선이 강할 수 있어 모자나 선크림을 챙기세요.",
    };
  }
  if (temp >= 23) {
    return {
      range: "23~27도",
      outfit: "반팔 + 얇은 셔츠/가디건",
      note: "실내 냉방 대비용 겉옷 한 장이 좋아요.",
    };
  }
  if (temp >= 20) {
    return {
      range: "20~22도",
      outfit: "긴팔 티/셔츠 + 면바지",
      note: "활동량이 많다면 가벼운 소재가 편해요.",
    };
  }
  if (temp >= 17) {
    return {
      range: "17~19도",
      outfit: "얇은 니트/맨투맨 + 긴바지",
      note: "아침, 저녁에는 가벼운 아우터를 추천해요.",
    };
  }
  if (temp >= 12) {
    return {
      range: "12~16도",
      outfit: "자켓/가디건 + 긴팔",
      note: "일교차가 커서 레이어드 코디가 좋아요.",
    };
  }
  if (temp >= 9) {
    return {
      range: "9~11도",
      outfit: "트렌치코트/가죽자켓 + 니트",
      note: "찬 바람을 막아줄 겉옷이 필요해요.",
    };
  }
  if (temp >= 5) {
    return {
      range: "5~8도",
      outfit: "코트 + 니트/기모",
      note: "목도리 같은 방한 소품을 함께 챙기세요.",
    };
  }
  return {
    range: "4도 이하",
    outfit: "패딩/두꺼운 코트 + 방한용품",
    note: "장갑, 목도리 등 보온 아이템이 필수예요.",
  };
}

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [locationText, setLocationText] = useState<string>("위치 정보 미확인");
  const [latInput, setLatInput] = useState<string>("37.5665");
  const [lonInput, setLonInput] = useState<string>("126.9780");
  const [locationSource, setLocationSource] = useState<
    "gps" | "ip" | "manual" | "quick"
  >("gps");

  type DiaryEntry = {
    id: string;
    text: string;
    createdAt: number; // unix ms
  };

  const DIARY_STORAGE_KEY = "weather_app.outfit_diaries_v1";

  const [diaryText, setDiaryText] = useState<string>("");
  const [diaryError, setDiaryError] = useState<string | null>(null);
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DIARY_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) return;

      const normalized: DiaryEntry[] = parsed
        .filter(
          (v): v is DiaryEntry =>
            typeof v === "object" &&
            v !== null &&
            typeof (v as DiaryEntry).id === "string" &&
            typeof (v as DiaryEntry).text === "string" &&
            typeof (v as DiaryEntry).createdAt === "number"
        )
        .sort((a, b) => b.createdAt - a.createdAt);

      setDiaryEntries(normalized);
    } catch {
      // localStorage 데이터가 깨져있을 수 있으니 조용히 무시
      setDiaryEntries([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const recommendation = useMemo(() => {
    if (!weather) return null;
    return getOutfitByTemperature(weather.temperature);
  }, [weather]);

  const weatherText = useMemo(() => {
    if (!weather) return "-";
    return weatherLabelByCode[weather.weatherCode] ?? `코드 ${weather.weatherCode}`;
  }, [weather]);

  const getCurrentPositionPromise = (options: PositionOptions) =>
    new Promise<GeolocationPosition>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, options);
    });

  const fetchCoordsByIp = async (): Promise<{ latitude: number; longitude: number }> => {
    const response = await fetch("https://ipapi.co/json/");
    if (!response.ok) {
      throw new Error("IP 기반 위치 조회에 실패했습니다.");
    }

    const data = (await response.json()) as IpLocationResponse;
    const latitude = Number(data.latitude);
    const longitude = Number(data.longitude);

    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      throw new Error("IP 위치 데이터 형식이 올바르지 않습니다.");
    }

    return { latitude, longitude };
  };

  const fetchWeatherByCoords = async (
    latitude: number,
    longitude: number,
    options?: {
      source?: "gps" | "ip" | "manual" | "quick";
      locationPrefix?: string;
    }
  ) => {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=auto`
      );

      if (!response.ok) {
        throw new Error(`날씨 API 응답 오류 (${response.status})`);
      }

      const data = await response.json();
      const current = data.current;

      if (!current || typeof current.temperature_2m === "undefined" || typeof current.weather_code === "undefined") {
        throw new Error("날씨 데이터 형식이 올바르지 않습니다.");
      }

      setWeather({
        temperature: Number(current.temperature_2m),
        weatherCode: Number(current.weather_code),
      });
      setLocationSource(options?.source ?? "gps");
      const prefix = options?.locationPrefix ? `${options.locationPrefix}` : "";
      setLocationText(`${prefix}위도 ${latitude.toFixed(4)}, 경도 ${longitude.toFixed(4)}`);
    } catch (fetchError) {
      const message =
        fetchError instanceof Error ? fetchError.message : "알 수 없는 오류가 발생했습니다.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCurrentLocation = async () => {
    if (!window.isSecureContext) {
      setError("위치 권한은 HTTPS 또는 localhost 환경에서만 동작합니다.");
      return;
    }

    if (!navigator.geolocation) {
      setError("이 브라우저는 위치 서비스를 지원하지 않습니다.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 1차: 고정밀 위치 시도 (모바일 GPS 정확도 우선)
      const precisePosition = await getCurrentPositionPromise({
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 0,
      });
      await fetchWeatherByCoords(precisePosition.coords.latitude, precisePosition.coords.longitude, {
        source: "gps",
      });
      return;
    } catch (firstError) {
      const geoError = firstError as GeolocationPositionError;

      if (geoError.code === geoError.PERMISSION_DENIED) {
        setError("위치 권한이 거부되었습니다. 주소창의 위치 권한을 허용해 주세요.");
        setLoading(false);
        return;
      }

      try {
        // 2차: 저정밀 위치 재시도 (데스크톱/Wi-Fi 환경 호환)
        const coarsePosition = await getCurrentPositionPromise({
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 300000,
        });
        await fetchWeatherByCoords(coarsePosition.coords.latitude, coarsePosition.coords.longitude, {
          source: "gps",
        });
        return;
      } catch (secondError) {
        const retryError = secondError as GeolocationPositionError;
        try {
          // 3차: 브라우저 위치가 막히면 IP 기반 대략 위치로 조회
          const ipCoords = await fetchCoordsByIp();
          await fetchWeatherByCoords(ipCoords.latitude, ipCoords.longitude, {
            source: "ip",
            locationPrefix: "대략 위치(IP 기반): ",
          });
          setError("정확한 GPS 위치를 가져오지 못해 대략 위치(IP 기반)로 조회했어요.");
          return;
        } catch {
          if (retryError.code === retryError.TIMEOUT) {
            setError("위치 요청 시간이 초과되었습니다. 수동 좌표 조회를 이용해 주세요.");
          } else if (retryError.code === retryError.POSITION_UNAVAILABLE) {
            setError("현재 기기에서 자동 위치 확인이 어렵습니다. 아래 수동 좌표 조회를 이용해 주세요.");
          } else {
            setError(`위치 정보를 가져오지 못했습니다. (코드: ${retryError.code})`);
          }
          setLoading(false);
        }
      }
    }
  };

  const fetchWeatherByManualCoords = async () => {
    const latitude = Number(latInput);
    const longitude = Number(lonInput);

    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      setError("수동 좌표가 숫자 형식이 아닙니다.");
      return;
    }

    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      setError("좌표 범위를 확인해 주세요. 위도(-90~90), 경도(-180~180)");
      return;
    }

    setLoading(true);
    setError(null);
    await fetchWeatherByCoords(latitude, longitude, { source: "manual" });
  };

  const fetchWeatherByQuickCity = async (city: QuickCity) => {
    setLatInput(String(city.latitude));
    setLonInput(String(city.longitude));
    setLoading(true);
    setError(null);
    await fetchWeatherByCoords(city.latitude, city.longitude, { source: "quick" });
  };

  const handleSaveDiary = async () => {
    setDiaryError(null);
    const text = diaryText.trim();
    if (!text) {
      setDiaryError("코디 기록 내용을 입력해 주세요.");
      return;
    }

    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

    const entry: DiaryEntry = {
      id,
      text,
      createdAt: Date.now(),
    };

    setDiaryEntries((prev) => {
      const next = [entry, ...prev].slice(0, 100);
      try {
        localStorage.setItem(DIARY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // localStorage quota/권한 문제 등은 UI만 남기고 조용히 무시
      }
      return next;
    });

    setDiaryText("");
  };

  const formatDiaryTime = (createdAt: number) => {
    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(createdAt));
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center p-6">
      <section className="w-full rounded-3xl bg-white/70 p-6 shadow-card backdrop-blur md:p-8">
        <div className="mb-6">
          <p className="text-sm font-medium text-brand-600">Weather Outfit Recommender</p>
          <h1 className="mt-1 text-5xl font-extrabold text-orange-400">
            오늘 뭐 입지? <HangerIcon className="inline-block translate-y-2 text-brand-600" />
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            현재 위치와 온도를 기반으로 오늘의 옷차림을 추천해 드려요.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchWeatherByCurrentLocation}
          disabled={loading}
          className="w-full rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {loading ? "날씨 확인 중..." : "내 위치로 날씨 확인하기"}
        </button>

        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">위치 실패 시 수동 조회</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {quickCities.map((city) => (
              <button
                key={city.name}
                type="button"
                onClick={() => fetchWeatherByQuickCity(city)}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-xs font-semibold text-brand-900 transition hover:bg-brand-50 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
              >
                <PinIcon className="text-brand-600" />
                {city.name}
              </button>
            ))}
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="relative">
              <CoordinateIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-600" />
              <input
                type="text"
                value={latInput}
                onChange={(event) => setLatInput(event.target.value)}
                placeholder="위도 (예: 37.5665)"
                className="w-full rounded-xl border border-slate-300 bg-white px-10 py-2 text-sm text-slate-800 outline-none ring-brand-300 transition focus:ring-2"
              />
            </div>
            <div className="relative">
              <CoordinateIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-600" />
              <input
                type="text"
                value={lonInput}
                onChange={(event) => setLonInput(event.target.value)}
                placeholder="경도 (예: 126.9780)"
                className="w-full rounded-xl border border-slate-300 bg-white px-10 py-2 text-sm text-slate-800 outline-none ring-brand-300 transition focus:ring-2"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={fetchWeatherByManualCoords}
            disabled={loading}
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:bg-slate-200"
          >
            수동 좌표로 날씨 조회
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 to-indigo-100 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">현재 날씨</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {weather ? `${weather.temperature.toFixed(1)}°C` : "--"}
            </p>
            <p className="mt-2 text-sm text-slate-700">상태: {weatherText}</p>
            <p className="mt-1 flex items-center gap-2 text-xs text-slate-600">
              <CoordinateIcon
                className={
                  locationSource === "ip" ? "text-brand-600/60" : "text-brand-600"
                }
              />
              <span>{locationText}</span>
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-gradient-to-br from-amber-50 to-orange-100 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">오늘의 추천 옷차림</p>
            <p className="mt-3 text-lg font-bold text-slate-900">
              {recommendation ? recommendation.outfit : "위치 기반 날씨를 먼저 확인해 주세요"}
            </p>
            <p className="mt-2 text-sm text-slate-700">
              {recommendation ? `기준 온도: ${recommendation.range}` : "-"}
            </p>
            <p className="mt-1 text-xs text-slate-500">{recommendation ? recommendation.note : "-"}</p>
          </article>
        </div>

        <div className="mt-6 rounded-3xl border border-brand-100 bg-white/60 p-5 shadow-card backdrop-blur md:p-6">
          <div className="flex items-center gap-2">
            <NotebookIcon className="text-brand-600" />
            <h2 className="text-lg font-bold text-brand-900">오늘의 코디 기록</h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            오늘의 코디/메모를 저장해 두고, 다음에 다시 참고해 보세요.
          </p>

          <div className="mt-4 grid gap-3">
            <textarea
              value={diaryText}
              onChange={(event) => {
                setDiaryText(event.target.value);
                setDiaryError(null);
              }}
              rows={3}
              placeholder="예: 회색 니트 + 청바지 + 베이지 트렌치, 신발은 스니커즈"
              className="w-full resize-none rounded-2xl border border-brand-100 bg-white/70 px-4 py-3 text-sm text-slate-800 outline-none ring-brand-300 transition focus:ring-2"
            />

            {diaryError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {diaryError}
              </div>
            )}

            <button
              type="button"
              onClick={handleSaveDiary}
              disabled={loading}
              className="w-full rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600/90 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              저장
            </button>
          </div>

          <div className="mt-5">
            {diaryEntries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-brand-200 bg-white/50 p-4 text-sm text-slate-600">
                아직 저장된 코디 기록이 없어요.
              </div>
            ) : (
              <ul className="space-y-3">
                {diaryEntries.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-2xl border border-brand-100 bg-white/70 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <NotebookIcon className="mt-0.5 text-brand-600" />
                      <div className="min-w-0 flex-1">
                        <p className="whitespace-pre-wrap break-words text-sm text-slate-800">
                          {entry.text}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                          {formatDiaryTime(entry.createdAt)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
